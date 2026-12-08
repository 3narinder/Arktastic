const express = require("express");
const router = express.Router();

// Loading Controllers
const {
  sendMessage,
  getChatMessages,
  chatTranscriptEmailExport,
} = require("../controllers/chatMessageController.js");

router.route("/").get(getChatMessages).post(sendMessage);

router.route("/export").post(chatTranscriptEmailExport);

module.exports = router;
