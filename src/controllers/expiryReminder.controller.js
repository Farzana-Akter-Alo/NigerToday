
const catchAsync = require("../utils/catchAsync");
const { expiryReminderService } = require("../services");

const runExpiryReminder = catchAsync(async (req, res) => {
  const result = await expiryReminderService.processExpiryReminders();

  res.status(200).send({
    code: 200,
    message: "Expiry reminders processed successfully",
    data: {
      processedCount: result,
    },
  });
});

module.exports = {
  runExpiryReminder,
};
