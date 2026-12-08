const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const phoneNumberSchema = require("./phoneNumberModel");

const ticketSchema = mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ["CUSTOMER_CALL", "CUSTOMER_CHAT", "ISSUE", "FEATURE", "MODIFICATION"],
      uppercase: true,
    },
    pageUrl: {
      type: String,
      required: false,
    },
    closedAt: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["OPEN", "INPROGRESS", "CLOSED"],
      uppercase: true,
      default: "OPEN",
    },
    source: {
      type: String,
      enum: ["WEBSITE", "DASHBOARD", "EMAIL"],
      uppercase: true,
    },
    team: {
      type: String,
      enum: ["IT", "OPERATIONS", "MANAGEMENT", "DESIGN", "MARKETING", "SUPPORT"],
      uppercase: true,
      default: "SUPPORT",
    },
    lastMessage: {
      content: String,
      isSeen: {
        default: false,
        type: Boolean,
      },
      from: String,
    },
    assignTo: {
      type: ObjectId,
      ref: "User",
    },
    originalRaisedBy: String,
    raisedBy: {
      type: ObjectId,
      ref: "User",
    },
    phoneNumber: phoneNumberSchema,
    emailId: {
      type: String,
    },
    subject: {
      type: String,
    },
    priority: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
      uppercase: true,
      default: "MEDIUM",
    },
    ticketId: String,
    reviewComment: { type: String },
    relatedTickets: [
      {
        _id: false,
        ticket: {
          type: ObjectId,
          ref: "Ticket",
        },
        relation: {
          type: String,
          enum: ["parent", "child"],
        },
      },
    ],
    closureEmailFlag: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Ticket", ticketSchema);
