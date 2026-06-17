const express = require("express");
const router = express.Router();
const dataController = require("../Controllers/dataController");
const attendanceControllers=require("../Controllers/attendaneControllers");
const registrationControllers = require("../Controllers/registrationControllers");

router.post("/enrollNew", dataController.getData);
router.post("/checkIn", dataController.checkIn);
router.get("/dashboard", dataController.getTotalCheckIn);
router.post("/createAttendance", attendanceControllers.createAttendance);
router.get("/todayCheckIn", attendanceControllers.attendance);
router.post("/signUp",registrationControllers.signUp);
router.post("/signIn",registrationControllers.signIn);
router.post("/logout",registrationControllers.logout);
module.exports = router;