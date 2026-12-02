const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const response = require("../config/response");
const { coustomerService } = require("../services");

// Create Customer
const createCoustomer = catchAsync(async (req, res) => {
  const customer = await coustomerService.createCoustomer(req.body);

  res.status(httpStatus.CREATED).json(
    response({
      message: "Customer Created",
      status: "OK",
      statusCode: httpStatus.CREATED,
      data: customer,
    }),
  );
});

// Get All Customers
const getAllCoustomers = catchAsync(async (req, res) => {
  const customers = await coustomerService.getAllCoustomers();

  res.status(httpStatus.OK).json(
    response({
      message: "Customer List",
      status: "OK",
      statusCode: httpStatus.OK,
      data: customers,
    }),
  );
});

// Get Single Customer
const getCoustomer = catchAsync(async (req, res) => {
  const customer = await coustomerService.getCoustomerById(
    req.params.customerId,
  );

  res.status(httpStatus.OK).json(
    response({
      message: "Customer Retrieved",
      status: "OK",
      statusCode: httpStatus.OK,
      data: customer,
    }),
  );
});

// Update Customer
const updateCoustomer = catchAsync(async (req, res) => {
  const customer = await coustomerService.updateCoustomerById(
    req.params.customerId,
    req.body,
  );

  res.status(httpStatus.OK).json(
    response({
      message: "Customer Updated",
      status: "OK",
      statusCode: httpStatus.OK,
      data: customer,
    }),
  );
});

// Delete Customer
const deleteCoustomer = catchAsync(async (req, res) => {
  const customer = await coustomerService.deleteCoustomerById(
    req.params.customerId,
  );

  res.status(httpStatus.OK).json(
    response({
      message: "Customer Deleted",
      status: "OK",
      statusCode: httpStatus.OK,
      data: customer,
    }),
  );
});

module.exports = {
  createCoustomer,
  getAllCoustomers,
  getCoustomer,
  updateCoustomer,
  deleteCoustomer,
};
