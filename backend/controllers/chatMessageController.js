// Loading models
const { validationResult } = require("express-validator");
const { default: mongoose } = require("mongoose");

const ChatMessage = require("../models/chatMessageModel");
const Ticket = require("../models/ticketModel");
const {
  chatTranscriptExportTemplate,
  chatBubbleTranscriptExportTemplate,
} = require("../utils/mailUtil");

exports.sendMessage = async (req, res) => {
  const { content, from, source } = req.body;
  const io = req.app.get("io");
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let chatMessage = new ChatMessage(req.body);

    await chatMessage.save();

    // lastMessage saving

    if (chatMessage.onModel == "Ticket") {
      let ticket = await Ticket.findOne({ _id: chatMessage.reference });

      ticket["lastMessage"] = {
        content,
        from,
        isSeen: false,
      };

      ticket.save();
    }

    // inbound message logic
    if (source == "EMAIL") {
      let email = null;
      let supportPerson = null;
      let supportEmail = null;
      let ticketId = null;

      if (chatMessage.onModel == "Ticket") {
        let ticket = await Ticket.findOne({ _id: chatMessage.reference })
          .select(["assignTo", "raisedBy", "emailId", "ticketId"])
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

        if (ticket.raisedBy) {
          email = ticket.raisedBy.email;
        } else if (ticket.emailId) {
          email = ticket.emailId;
        }
        supportPerson = ticket.assignTo.firstName;
        supportEmail = ticket.assignTo.email;
        ticketId = ticket.ticketId;
      }

      if (email) {
        let chatMessages = await ChatMessage.find({ reference: chatMessage.reference })
          .select(["content", "from", "createdAt", "_id", "isSeen"])
          .sort({ createdAt: -1 })
          .limit(Number(5))
          .skip(1);
        await chatBubbleTranscriptExportTemplate(
          ticketId,
          email,
          chatMessages.reverse(),
          content,
          supportPerson,
          supportEmail
        );
      }
    }
    let toSend = {
      content,
      source: source ? source : "WEBSITE",
      from,
      reference: req.body.reference,
      _id: chatMessage._id,
      isSeen: chatMessage.isSeen,
    };
    io.in(req.body.reference).emit("chatMessage", toSend);

    res.json();
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while sending chat Message." });
  }
};

exports.getChatMessages = async (req, res) => {
  let query = {};
  let sort = {};
  const {
    reference,
    onModel,
    sortby = "createdAt",
    sortdirection = -1,
    pagenumber = 1,
    pagesize = 30,
  } = req.query;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    sort[String(sortby)] = sortdirection;
    query.reference = reference;
    query.onModel = onModel;

    let chatMessages = await ChatMessage.find(query)
      .select(["content", "from", "createdAt", "_id", "isSeen", "source", "reference"])
      .sort(sort)
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    let ticket = await Ticket.findById(reference)
      .select("assignTo")
      .populate({
        path: "assignTo",
        model: "User",
        select: ["email", "firstName", "lastName"],
      });

    res.json({ chat: chatMessages, support: ticket.assignTo?.firstName });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while getting chat Messages." });
  }
};

exports.chatTranscriptEmailExport = async (req, res) => {
  const { reference } = req.body;
  try {
    const chats = await ChatMessage.find({ reference });

    let email = null;
    let supportPerson = null;
    let supportEmail = null;
    if (chats[0].onModel == "Ticket") {
      let ticket = await Ticket.findOne({ _id: reference })
        .select(["assignTo", "raisedBy", "emailId"])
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

      if (ticket.raisedBy) {
        email = ticket.raisedBy.email;
      } else if (ticket.emailId) {
        email = ticket.emailId;
      }
      supportPerson = ticket.assignTo.firstName;
      supportEmail = ticket.assignTo.email;
    }

    if (email) {
      await chatTranscriptExportTemplate(email, chats, supportPerson, supportEmail);
    }

    res.json("done");
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while generating export." });
  }
};
