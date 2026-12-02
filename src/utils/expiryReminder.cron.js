
const cron = require("node-cron");
const { expiryReminderService } = require("../services");
const logger = require("../config/logger");

// Run every day at 12:00 AM Bangladesh time
const startExpiryReminderCron = () => {
  cron.schedule(
    "0 0 * * *",
    async () => {
      logger.info("Expiry Reminder Cron Job started");

      try {
        await expiryReminderService.processExpiryReminders();

        logger.info("Expiry Reminder Cron Job completed");
      } catch (error) {
        logger.error("Expiry Reminder Cron Job failed:", error);
      }
    },
    {
      timezone: "Asia/Dhaka",
    }
  );

  logger.info("Expiry Reminder Cron Job scheduled for 12:00 AM");
};

module.exports = {
  startExpiryReminderCron,
};
