const express = require("express");

const router = express.Router();

const {
  createMeeting,
  getMeetings,
  updateMeeting,
  deleteMeeting,
} = require("../controllers/meetingController");

router.post("/", createMeeting);

router.get("/", getMeetings);

router.put("/:id", updateMeeting);

router.delete("/:id", deleteMeeting);

module.exports = router;