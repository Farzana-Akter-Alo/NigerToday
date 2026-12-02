
const httpStatus = require("http-status");
const { Renewal, Coustomer } = require("../models");
const ApiError = require("../utils/ApiError");

// Sync Customer Information
const syncCustomer = async (customerId) => {
  const latestRenewal = await Renewal.findOne({ customerId }).sort({
    createdAt: -1,
  });

  if (latestRenewal) {
    await Coustomer.findByIdAndUpdate(
      customerId,
      {
        $set: {
          startDate: latestRenewal.periodStart,
          durationMonths: latestRenewal.durationMonths,
          expiresAt: latestRenewal.periodEnd,
        },
      },
      { runValidators: true }
    );
  } else {
    await Coustomer.findByIdAndUpdate(customerId, {
      $set: {
        startDate: null,
        durationMonths: null,
        expiresAt: null,
      },
    });
  }
};

// Create Renewal
const createRenewal = async (renewalBody) => {
  if (!renewalBody) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "Renewal data is required"
    );
  }

  // Check Customer Exists
  const customer = await Coustomer.findById(renewalBody.customerId);

  if (!customer) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      "Customer not found"
    );
  }

  const renewal = await Renewal.create({ ...renewalBody });

  // Update Customer Information
  await syncCustomer(renewal.customerId);

  return renewal;
};

// Get All Renewals
const getAllRenewals = async () => {
  return Renewal.find();
};

// Get Renewals By Customer ID
const getRenewalsByCustomerId = async (customerId) => {
  return Renewal.find({ customerId }).sort({ createdAt: -1 });
};

// Get Single Renewal
const getRenewalById = async (renewalId) => {
  const renewal = await Renewal.findById(renewalId);

  if (!renewal) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      "Renewal not found"
    );
  }

  return renewal;
};

// Update Renewal
const updateRenewalById = async (renewalId, updateBody) => {
  const renewal = await Renewal.findByIdAndUpdate(
    renewalId,
    updateBody,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!renewal) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      "Renewal not found"
    );
  }

  // Update Customer Information
  await syncCustomer(renewal.customerId);

  return renewal;
};

// Delete Renewal
const deleteRenewalById = async (renewalId) => {
  const renewal = await Renewal.findByIdAndDelete(renewalId);

  if (!renewal) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      "Renewal not found"
    );
  }

  // Update Customer Information
  await syncCustomer(renewal.customerId);

  return renewal;
};

module.exports = {
  createRenewal,
  getAllRenewals,
  getRenewalsByCustomerId,
  getRenewalById,
  updateRenewalById,
  deleteRenewalById,
};
