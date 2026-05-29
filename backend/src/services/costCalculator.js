const calculateMeetingCost = (participants, duration) => {
  let totalCost = 0;

  participants.forEach((participant) => {
    totalCost += (participant.hourlyRate / 60) * duration;
  });

  return Math.round(totalCost);
};

module.exports = calculateMeetingCost;