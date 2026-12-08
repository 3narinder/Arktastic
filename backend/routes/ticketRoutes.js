const express = require("express");
const { param, query } = require("express-validator");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");
const multer = require("multer");

const upload = multer();

// Loading Controllers
const {
  getTicketList,
  createTicket,
  getTicket,
  updateTicket,
  webhook,
} = require("../controllers/ticketController");

router
  .route("/")
  .get(
    auth,
    role.checkRole(role.ROLES.SuperAdmin, role.ROLES.Admin),
    [
      query("pagenumber").isInt().optional().trim().escape(),
      query("pagesize").isInt().optional().trim().escape(),
    ],
    getTicketList
  )
  .post(
    // VALIDATION PENDING
    createTicket
  );

router
  .route("/single/:id")
  .get(
    auth,
    role.checkRole(role.ROLES.Admin, role.ROLES.SuperAdmin),
    [param("id").isMongoId().not().isEmpty()],
    getTicket
  )
  .put(
    auth,
    role.checkRole(role.ROLES.Admin, role.ROLES.SuperAdmin),
    [param("id").isMongoId().not().isEmpty()],
    updateTicket
  );

router.route("/webhook").post(upload.any(), webhook);

module.exports = router;
