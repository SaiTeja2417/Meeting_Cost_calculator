const meetings = require("../data/meetingsStore");

const getAnalytics = (req, res) => {

  const totalMeetings =
    meetings.length;

  const totalCostSpent =
    meetings.reduce(
      (acc, curr) =>
        acc + curr.totalCost,
      0
    );

  const averageMeetingCost =
    totalMeetings > 0
      ? totalCostSpent /
        totalMeetings
      : 0;

  const mostExpensiveMeeting =
    meetings.reduce(
      (max, meeting) =>
        meeting.totalCost >
        (max?.totalCost || 0)
          ? meeting
          : max,
      null
    );

  res.json({
    totalMeetings,
    totalCostSpent,
    averageMeetingCost,
    mostExpensiveMeeting,
  });
};

module.exports = {
  getAnalytics,
};