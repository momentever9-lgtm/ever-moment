const express = require("express");
const router = express.Router();

const controller = require("../controllers/appointmentController");

console.log("DEBUG:", controller); // 👈 VERY IMPORTANT

router.post("/book", controller.bookAppointment);

module.exports = router;