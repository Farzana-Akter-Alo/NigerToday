
const mongoose = require("mongoose");
const {
  User,
  Coustomer,
  Notification,
  ReminderLog,
} = require("../models");

const emailService = require("./email.service");

const TIME_ZONE = "Asia/Dhaka";
const REMINDER_DAYS = [3, 2, 1, 0];

// Get current date in Bangladesh timezone (YYYY-MM-DD)
const getBangladeshDate = () => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
};

// Convert YYYY-MM-DD into UTC date for date comparison
const dateStringToUTC = (dateString) => {
  const [year, month, day] = dateString.split("-").map(Number);

  return new Date(Date.UTC(year, month - 1, day));
};

// Calculate remaining days between two calendar dates
const getDaysDifference = (today, expiryDate) => {
  const todayDate = dateStringToUTC(today);

  const expiryDateString = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(expiryDate));

  const expiryDateUTC = dateStringToUTC(expiryDateString);

  return Math.round(
    (expiryDateUTC.getTime() - todayDate.getTime()) /
      (1000 * 60 * 60 * 24)
  );
};

// Send expiry reminder to one customer
const sendCustomerExpiryReminder = async (customer, daysLeft) => {
  const expiryDate = new Date(customer.expiresAt);

  // Check whether this reminder has already been sent
  const existingReminder = await ReminderLog.findOne({
    customerId: customer._id,
    expiryDate,
    daysLeft,
  });

  if (existingReminder) {
    return;
  }

  // Send email to customer
  await emailService.sendExpiryReminderEmail(customer, daysLeft);

  // Save reminder log after successful email
  // Unique index also prevents duplicate logs
  await ReminderLog.create({
    customerId: customer._id,
    expiryDate,
    daysLeft,
  });

  return true;
};

// Create notification for admins
const createAdminExpiryNotification = async (customer, daysLeft) => {
  const admins = await User.find({
    role: "admin",
    isDeleted: false,
  }).select("_id");

  if (!admins.length) {
    return;
  }

  const expiryDate = new Date(customer.expiresAt).toLocaleDateString(
    "en-GB",
    { timeZone: TIME_ZONE }
  );

  let message;

  if (daysLeft === 0) {
    message = `${customer.fullName}'s subscription expires today (${expiryDate}).`;
  } else {
    message = `${customer.fullName}'s subscription will expire in ${daysLeft} days (${expiryDate}).`;
  }

  const notifications = admins.map((admin) => ({
    userId: admin._id,
    role: "admin",
    title: "Customer Expiry Reminder",
    content: message,
    type: "customer_expiry",
    priority: daysLeft <= 1 ? "high" : "medium",
    status: "unread",
  }));

  // Avoid duplicate admin notifications for the same reminder
  const transactionId = `expiry_${customer._id}_${new Date(
    customer.expiresAt
  ).getTime()}_${daysLeft}`;

  for (const notification of notifications) {
    await Notification.updateOne(
      {
        userId: notification.userId,
        transactionId,
      },
      {
        $setOnInsert: {
          ...notification,
          transactionId,
        },
      },
      { upsert: true }
    );
  }
};

// Process all customers whose expiry date is approaching
const processExpiryReminders = async () => {
  const today = getBangladeshDate();

  console.log(`[Expiry Reminder] Checking customers for ${today}`);

  const customers = await Coustomer.find({
    expiresAt: { $ne: null },
    email: { $exists: true, $ne: "" },
  });

  let processedCount = 0;

  for (const customer of customers) {
    try {
      const daysLeft = getDaysDifference(today, customer.expiresAt);

      if (!REMINDER_DAYS.includes(daysLeft)) {
        continue;
      }

      await sendCustomerExpiryReminder(customer, daysLeft);

      await createAdminExpiryNotification(customer, daysLeft);

      processedCount++;

      console.log(
        `[Expiry Reminder] Processed ${customer.fullName} - ${daysLeft} days left`
      );
    } catch (error) {
      // A duplicate log can occur if another process handled the same reminder.
      if (error.code === 11000) {
        console.log(
          `[Expiry Reminder] Duplicate reminder skipped for ${customer.fullName}`
        );
        continue;
      }

      console.error(
        `[Expiry Reminder] Failed for ${customer.fullName}:`,
        error.message
      );
    }
  }

  console.log(
    `[Expiry Reminder] Completed. Processed: ${processedCount}`
  );

  return processedCount;
};

module.exports = {
  processExpiryReminders,
};
