const { validationResult } = require("express-validator");
const axios = require("axios");

// Loading models
const Ticket = require("../models/ticketModel");
const ChatMessage = require("../models/chatMessageModel");
const Admin = require("../models/adminModel");
const { adminTicketAcceptEmail, userTicketStatusEmail } = require("../utils/mailUtil");
const User = require("../models/userModel");
const moment = require("moment");
const { mailer, telnyx } = require("../config/keys");

// sendgrid
const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(String(mailer.apiKey));

exports.getTicketList = async (req, res) => {
  const { pagenumber = 1, pagesize = 20 } = req.query;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const tickets = await Ticket.find({})
      .populate({
        path: "assignTo",
        model: "User",
        select: ["email", "firstName", "lastName"],
      })
      .populate({
        path: "raisedBy",
        model: "User",
        select: ["email", "firstName", "lastName"],
      })
      .sort({ createdAt: -1 })
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    const totalTicketsCount = await Ticket.countDocuments({});

    const response = {
      tickets,
      totalTicketsCount,
    };
    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting TicketList" });
  }
};

exports.createTicket = async (req, res) => {
  const { type, pageUrl, subject, userId, phoneNumber, emailId, raisedBy, parentId, source, team } =
    req.body;
  const io = req.app.get("io");
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let oldTicket = await Ticket.findOne().sort({ createdAt: -1 }).select("ticketId");

    let ticket = new Ticket({
      type,
      pageUrl,
      subject,
      raisedBy: raisedBy ? raisedBy : userId,
      team,
      phoneNumber,
      emailId,
      source,
      lastMessage: { content: "Chat Initiated", from: "BOT", isSeen: true },
      ticketId: oldTicket ? Number(oldTicket.ticketId) + 1 : "1000000001",
    });

    // linking with parent
    if (parentId) {
      ticket.relatedTickets = [{ ticket: parentId, relation: "parent" }];
    }

    io.emit("createdTicket", "customerSupport");

    // send mail to respective admins
    if (team) {
      sendTicketCreationMailAdmin(team, ticket);
    }

    if (type === "CUSTOMER_CHAT" || type === "CUSTOMER_CALL") {
      sendTicketCreationMessageAdmin(type);
    }

    // parent linking
    if (parentId) {
      let parentTicket = await Ticket.findById(parentId)
        .select(["relatedTickets", "raisedBy", "emailId"])
        .populate({
          path: "raisedBy",
          model: "User",
          select: ["email", "firstName", "lastName"],
        });

      if (Array.isArray(parentTicket.relatedTickets)) {
        parentTicket.relatedTickets.push({ ticket, relation: "child" });
      } else {
        parentTicket.relatedTickets = [{ ticket, relation: "child" }];
      }
      ticket.originalRaisedBy = parentTicket?.raisedBy?.email || parentTicket?.emailId;
      await ticket.save();
      await parentTicket.save();
    } else {
      await ticket.save();
    }

    if (type === "CUSTOMER_CHAT") {
      new ChatMessage({
        content:
          "A Support executive will be assigned to help you shortly. Meanwhile, it would be great if you could elaborate on your concern.",
        from: "BOT",
        reference: ticket._id,
        onModel: "Ticket",
      }).save();
      new ChatMessage({
        content: subject,
        from: "BOT",
        reference: ticket._id,
        onModel: "Ticket",
      }).save();
    }

    return res.status(200).json(ticket);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error creating Ticket." });
  }
};

const sendTicketCreationMailAdmin = async (team, ticket) => {
  try {
    let teamAdmins = await Admin.find({ teams: team })
      .populate({
        path: "user",
        model: "User",
        select: ["email"],
      })
      .select(["user"]);

    for (let admin of teamAdmins) {
      await adminTicketAcceptEmail(admin.user.email, ticket);
    }
  } catch (error) {
    console.error(error);
  }
};

const sendTicketCreationMessageAdmin = async (type) => {
  try {
    let query = {};
    if (type === "CUSTOMER_CHAT") {
      query["chatAvailability"] = true;
    } else {
      query["callAvailability"] = true;
    }
    let activeAdmins = await Admin.find(query)
      .populate("address")
      .populate({
        path: "user",
        model: "User",
        select: ["email", "phoneNumber"],
      })
      .select(["user", "address"]);

    for (let admin of activeAdmins) {
      if (!admin.user.phoneNumber) continue;
      let data = JSON.stringify({
        from: "Arktastic",
        to: admin.user.phoneNumber.countryCode + admin.user.phoneNumber.number,
        text: `Dear support executive, a customer has requested for help, please login to dash to check.`,
        messaging_profile_id: telnyx.messagingProfileId,
      });

      let config = {
        method: "post",
        url: telnyx.url,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${telnyx.apiKey}`,
        },
        data: data,
      };

      await axios(config);
    }
  } catch (error) {
    console.error(error);
  }
};

exports.getTicket = async (req, res) => {
  const { id } = req.params;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    res.json(
      await Ticket.findById(id)
        .populate({
          path: "assignTo",
          model: "User",
          select: ["email", "firstName", "lastName"],
        })
        .populate({
          path: "raisedBy",
          model: "User",
          select: ["email", "firstName", "lastName"],
        })
        .populate({
          path: "relatedTickets.ticket",
          model: "Ticket",
          select: ["ticketId", "team"],
        })
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while fetching Ticket." });
  }
};

exports.updateTicket = async (req, res) => {
  const { id } = req.params;
  const io = req.app.get("io");
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    if (req.body.assignTo) {
      io.emit("assignedCustomerAnnounce", id);
      io.in(id).emit("assignedTicket", id);
    }

    let ticket = await Ticket.findByIdAndUpdate(
      id,
      {
        $set: req.body,
      },
      {
        new: true,
      }
    )
      .populate({
        path: "assignTo",
        model: "User",
        select: ["email", "firstName", "lastName", "gender", "role"],
        // select: ["user", "callAvailability", "chatAvailability", "avatar"],
      })
      .populate({
        path: "raisedBy",
        model: "User",
        select: ["email"],
      });

    if (req.body.status === "CLOSED") {
      io.in(id).emit("closeTicket", id);
      // ticket closure mail
      let email = null;
      if (ticket.raisedBy) {
        email = ticket.raisedBy.email;
      } else if (ticket.emailId) {
        email = ticket.emailId;
      }

      if (email) {
        await userTicketStatusEmail(email, ticket);
      }
    }

    res.json(ticket);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while updating Ticket." });
  }
};

exports.webhook = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    const io = req.app.get("io");

    var from = req.body.from;
    var text = req.body.text;
    var htmlContent = req.body.html;
    var subject = req.body.subject.trim();

    // console.log(req.body);
    let email = from.split("<").pop().split(">")[0].trim().toLowerCase();
    let content = text.includes("On ")
      ? text.substring(0, text.indexOf("On ")).trim().replace(">", "").replace(/\n/g, "")
      : text.trim();

    // console.log("Text", text);
    if (content.length == 0) {
      res.status(200).json("Empty");
      return;
    }

    // check if email is being sent by admin
    // will use ticketID in subject
    let sourceSide = "raisedBy";
    let isAdmin = false;

    let user = {};
    user = await User.findOne({ email }).select(["_id", "email"]);
    if (!user) {
      user = {};
      user["email"] = email;
    }

    if (email.includes("arktastic")) {
      sourceSide = "assignTo";
      isAdmin = true;
    }
    let ticket;
    if (isAdmin) {
      ticket = await Ticket.findOne({
        ticketId: subject.split("#").pop().split(",")[0].trim(),
        updatedAt: { $gte: moment().subtract(3, "days") },
        type: "CUSTOMER_CHAT",
      })
        .sort({ createdAt: -1 })
        .populate({
          path: "assignTo",
          model: "User",
          select: ["email", "firstName", "lastName", "gender", "role"],
        })
        .populate({
          path: "raisedBy",
          model: "User",
          select: ["email"],
        });
    } else {
      ticket = await Ticket.findOne({
        $or: [{ emailId: user.email }, { [sourceSide]: user._id }],
        updatedAt: { $gte: moment().subtract(3, "days") },
        type: "CUSTOMER_CHAT",
      })
        .sort({ createdAt: -1 })
        .populate({
          path: "assignTo",
          model: "User",
          select: ["email", "firstName", "lastName"],
        })
        .populate({
          path: "raisedBy",
          model: "User",
          select: ["email"],
        });
    }

    // If customer has no associated ticket present or replying after 3 days.
    if (!ticket) {
      console.log("Creating New Ticket");
      let oldTicket = await Ticket.findOne().sort({ createdAt: -1 }).select("ticketId");
      let newTicket = new Ticket({
        type: "CUSTOMER_CHAT",
        source: "EMAIL",
        emailId: user.email,
        subject,
        ticketId: oldTicket ? Number(oldTicket.ticketId) + 1 : "1000000001",
      });
      await newTicket.save();

      new ChatMessage({
        content,
        htmlContent,
        from: user.email,
        reference: newTicket._id,
        onModel: "Ticket",
        source: "EMAIL",
      }).save();

      const msg = {
        to: user.email,
        from: "helpdesk@support.arktastic.com",
        subject: `Arktastic Support via Email`,
        html: `<div><h2>Hi, Thanks for contacting us, Your ticket has been raised with ticket no. #${newTicket.ticketId}, our executive will reply you very soon.<h2><p>Meanwhile you can reply to this email about your problem/concern.</p><div>`,
      };

      // @prince SEND MAIL TO SUPPORT TEAM ABOUT NEW TICKET
      await sgMail.send(msg);

      sendTicketCreationMailAdmin("SUPPORT", newTicket);

      return res.status(200).json("Success");
    }

    let chatMessage = await new ChatMessage({
      content,
      htmlContent,
      from: isAdmin ? ticket?.assignTo?.email || "BOT" : ticket?.raisedBy?.email || ticket?.emailId,
      reference: ticket._id,
      onModel: "Ticket",
      source: "EMAIL",
    }).save();

    let toSend = {
      content,
      htmlContent,
      from: isAdmin ? ticket?.assignTo?.email || "BOT" : ticket?.raisedBy?.email || ticket?.emailId,
      _id: String(chatMessage._id),
      reference: String(ticket._id),
      isSeen: chatMessage.isSeen,
      source: "EMAIL",
    };

    io.in(String(chatMessage.reference)).emit("chatMessage", toSend);

    // If ticket is Assigned already Inform ticket support person
    if (ticket?.assignTo) {
      const msg = {
        to: isAdmin ? ticket.emailId || ticket?.raisedBy?.email : ticket?.assignTo?.email,
        from: "helpdesk@support.arktastic.com",
        subject: `Arktastic Helpdesk #${ticket?.ticketId}, has a new reply`,
        html: content,
      };

      await sgMail.send(msg);
    }

    res.status(200).json("Success");
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while updating Ticket." });
  }
};
