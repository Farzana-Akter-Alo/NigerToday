const mongoose = require("mongoose");

const renewalSchema = new mongoose.Schema(
  {
    customerId: {
      type: String,
      required: [true, "Customer id is required"],
    },
    periodStart: {
      type: Date,
      required: [true, "Period start is required"],
    },
    periodEnd: {
      type: Date,
      required: [true, "Period end is required"],
    },
    durationMonths: {
      type: Number,
      required: [true, "Duration in months is required"],
    },
    type: {
      type: String,
      required: [true, "Type is required"],
      enum: ["renewal", "initial"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("Renewal", renewalSchema);