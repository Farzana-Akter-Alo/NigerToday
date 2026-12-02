
const express = require("express");
const auth = require("../../middlewares/auth");
const expiryReminderController = require("../../controllers/expiryReminder.controller");

const router = express.Router();

// Manual Expiry Reminder Test (Admin only)
router.post(
  "/run",
  auth("admin"),
  expiryReminderController.runExpiryReminder
);

module.exports = router;
