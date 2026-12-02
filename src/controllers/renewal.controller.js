const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const response = require("../config/response");
const { renewalService } = require("../services");

// Create Renewal
const createRenewal = catchAsync(async (req, res) => {
  const renewal = await renewalService.createRenewal(req.body);

  res.status(httpStatus.CREATED).json(
    response({
      message: "Renewal Created",
      status: "OK",
      statusCode: httpStatus.CREATED,
      data: renewal,
    }),
  );
});

// Get All Renewals
const getAllRenewals = catchAsync(async (req, res) => {
  const renewals = await renewalService.getAllRenewals();

  res.status(httpStatus.OK).json(
    response({
      message: "Renewal List",
      status: "OK",
      statusCode: httpStatus.OK,
      data: renewals,
    }),
  );
});

// Get Renewals By Customer ID
const getRenewalsByCustomerId = catchAsync(async (req, res) => {
  const renewals = await renewalService.getRenewalsByCustomerId(
    req.params.customerId,
  );

  res.status(httpStatus.OK).json(
    response({
      message: "Customer Renewal List",
      status: "OK",
      statusCode: httpStatus.OK,
      data: renewals,
    }),
  );
});

// Get Single Renewal
const getRenewal = catchAsync(async (req, res) => {
  const renewal = await renewalService.getRenewalById(req.params.renewalId);

  res.status(httpStatus.OK).json(
    response({
      message: "Renewal Retrieved",
      status: "OK",
      statusCode: httpStatus.OK,
      data: renewal,
    }),
  );
});

// Update Renewal
const updateRenewal = catchAsync(async (req, res) => {
  const renewal = await renewalService.updateRenewalById(
    req.params.renewalId,
    req.body,
  );

  res.status(httpStatus.OK).json(
    response({
      message: "Renewal Updated",
      status: "OK",
      statusCode: httpStatus.OK,
      data: renewal,
    }),
  );
});

// Delete Renewal
const deleteRenewal = catchAsync(async (req, res) => {
  const renewal = await renewalService.deleteRenewalById(req.params.renewalId);

  res.status(httpStatus.OK).json(
    response({
      message: "Renewal Deleted",
      status: "OK",
      statusCode: httpStatus.OK,
      data: renewal,
    }),
  );
});

module.exports = {
  createRenewal,
  getAllRenewals,
  getRenewalsByCustomerId,
  getRenewal,
  updateRenewal,
  deleteRenewal,
};
