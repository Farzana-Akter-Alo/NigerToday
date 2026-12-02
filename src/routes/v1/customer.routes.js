
const express = require("express");
const auth = require("../../middlewares/auth");
const validate = require("../../middlewares/validate");
const { customerController } = require("../../controllers");

const router = express.Router();

// Create Customer
router.route("/create").post(auth("admin"), customerController.createCoustomer);

// Get All Customers
router.route("/").get(auth("admin"), customerController.getAllCoustomers);

// Get Single Customer
router.route("/:customerId").get(auth("admin"), customerController.getCoustomer);

// Update Customer
router.route("/:customerId").patch(auth("admin"), customerController.updateCoustomer);

// Delete Customer
router.route("/:customerId").delete(auth("admin"), customerController.deleteCoustomer);

module.exports = router;
