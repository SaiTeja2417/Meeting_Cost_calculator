const generateRecommendation = ({
  totalCost,
  agendaQuality,
  participantCount,
  duration,
}) => {

  if (totalCost > 5000 && agendaQuality === "weak") {
    return {
      verdict: "not-recommended",
      title: "Meeting Not Recommended",
      color: "red",
      message:
        "High-cost meeting with weak agenda",
    };
  }

  if (totalCost > 5000 && agendaQuality === "strong") {
    return {
      verdict: "recommended",
      title: "Meeting Justified",
      color: "green",
      message:
        "High-cost but strong agenda",
    };
  }

  if (duration > 60) {
    return {
      verdict: "warning",
      title: "Long Meeting",
      color: "yellow",
      message:
        "Consider reducing duration",
    };
  }

  return {
    verdict: "recommended",
    title: "Meeting Looks Fine",
    color: "blue",
    message:
      "Meeting cost and agenda are acceptable",
  };
};

module.exports = generateRecommendation;