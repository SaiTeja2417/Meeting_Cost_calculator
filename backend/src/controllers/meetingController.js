const { v4: uuidv4 } = require("uuid");

const meetings = require("../data/meetingsStore");

const calculateMeetingCost = require("../services/costCalculator");

const analyzeAgenda = require("../utils/agendaAnalyzer");

const generateRecommendation = require("../services/recommendationService");


// CREATE MEETING
const createMeeting = (req, res) => {
  try {

    const {
      agenda,
      duration,
      participants,
    } = req.body;

    const totalCost = calculateMeetingCost(
      participants,
      duration
    );

    const agendaAnalysis = analyzeAgenda(agenda);

    const recommendation =
      generateRecommendation({
        totalCost,
        agendaQuality:
          agendaAnalysis.quality,
        participantCount:
          participants.length,
        duration,
      });

    const meeting = {
      id: uuidv4(),
      agenda,
      duration,
      participants,
      totalCost,
      recommendation,
      createdAt: new Date(),
    };

    meetings.push(meeting);

    res.status(201).json(meeting);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// GET ALL MEETINGS
const getMeetings = (req, res) => {
  res.json(meetings);
};


// UPDATE MEETING
const updateMeeting = (req, res) => {

  const meeting = meetings.find(
    (m) => m.id === req.params.id
  );

  if (!meeting) {
    return res.status(404).json({
      message: "Meeting not found",
    });
  }

  const {
    agenda,
    duration,
    participants,
  } = req.body;

  const totalCost =
    calculateMeetingCost(
      participants,
      duration
    );

  const agendaAnalysis =
    analyzeAgenda(agenda);

  const recommendation =
    generateRecommendation({
      totalCost,
      agendaQuality:
        agendaAnalysis.quality,
      participantCount:
        participants.length,
      duration,
    });

  meeting.agenda = agenda;
  meeting.duration = duration;
  meeting.participants = participants;
  meeting.totalCost = totalCost;
  meeting.recommendation =
    recommendation;

  res.json(meeting);
};


// DELETE MEETING
const deleteMeeting = (req, res) => {

  const index = meetings.findIndex(
    (m) => m.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Meeting not found",
    });
  }

  meetings.splice(index, 1);

  res.json({
    message: "Meeting deleted",
  });
};

module.exports = {
  createMeeting,
  getMeetings,
  updateMeeting,
  deleteMeeting,
};