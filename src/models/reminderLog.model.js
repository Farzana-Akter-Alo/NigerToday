
const mongoose = require("mongoose");

const reminderLogSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Coustomer",
      required: true,
    },
    expiryDate: {
      type: Date,
      required: true,
    },
    daysLeft: {
      type: Number,
      required: true,
      enum: [3, 2, 1, 0],
    },
    sentAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Prevent duplicate reminders
reminderLogSchema.index(
  { customerId: 1, expiryDate: 1, daysLeft: 1 },
  { unique: true }
);

module.exports = mongoose.model("ReminderLog", reminderLogSchema);
