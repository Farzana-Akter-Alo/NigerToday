
const express = require("express");
const auth = require("../../middlewares/auth");
const renewalController = require("../../controllers/renewal.controller");

const router = express.Router();

// Create Renewal
router.route("/create").post(auth("admin"), renewalController.createRenewal);

// Get All Renewals
router.route("/").get(auth("admin"), renewalController.getAllRenewals);

// Get Renewals By Customer ID
router
  .route("/customer/:customerId")
  .get(auth("admin"), renewalController.getRenewalsByCustomerId);

// Get Single Renewal
router.route("/:renewalId").get(auth("admin"), renewalController.getRenewal);

// Update Renewal
router.route("/:renewalId").patch(auth("admin"), renewalController.updateRenewal);

// Delete Renewal
router.route("/:renewalId").delete(auth("admin"), renewalController.deleteRenewal);

module.exports = router;
