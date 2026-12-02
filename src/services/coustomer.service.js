
const httpStatus = require("http-status");
const { Coustomer } = require("../models");
const ApiError = require("../utils/ApiError");

// Create Customer
const createCoustomer = async (coustomerBody) => {
  if (!coustomerBody.email) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "Coustomer Email is required!"
    );
  }

  return Coustomer.create({ ...coustomerBody });
};

// Get All Customers
const getAllCoustomers = async () => {
  return Coustomer.find();
};

// Get Single Customer
const getCoustomerById = async (customerId) => {
  const customer = await Coustomer.findById(customerId);

  if (!customer) {
    throw new ApiError(httpStatus.NOT_FOUND, "Customer not found");
  }

  return customer;
};

// Update Customer
const updateCoustomerById = async (customerId, updateBody) => {
  const customer = await Coustomer.findByIdAndUpdate(
    customerId,
    updateBody,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!customer) {
    throw new ApiError(httpStatus.NOT_FOUND, "Customer not found");
  }

  return customer;
};

// Delete Customer
const deleteCoustomerById = async (customerId) => {
  const customer = await Coustomer.findByIdAndDelete(customerId);

  if (!customer) {
    throw new ApiError(httpStatus.NOT_FOUND, "Customer not found");
  }

  return customer;
};

module.exports = {
  createCoustomer,
  getAllCoustomers,
  getCoustomerById,
  updateCoustomerById,
  deleteCoustomerById,
};
