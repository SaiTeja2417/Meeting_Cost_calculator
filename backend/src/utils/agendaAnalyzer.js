const analyzeAgenda = (agenda) => {
  if (!agenda.trim()) {
    return {
      quality: "none",
      message: "",
    };
  }

  const weakKeywords = [
    "sync",
    "meeting",
    "discussion",
    "catch up",
    "chat",
  ];

  const strongIndicators = [
    "finalize",
    "resolve",
    "deploy",
    "launch",
    "strategy",
    "decision",
    "review",
  ];

  const lowerAgenda = agenda.toLowerCase();

  const hasWeakKeywords = weakKeywords.some((keyword) =>
    lowerAgenda.includes(keyword)
  );

  const hasStrongIndicators = strongIndicators.some((keyword) =>
    lowerAgenda.includes(keyword)
  );

  if (agenda.trim().length < 10) {
    return {
      quality: "weak",
      message: "Agenda too short",
    };
  }

  if (hasWeakKeywords && !hasStrongIndicators) {
    return {
      quality: "weak",
      message: "Agenda too vague",
    };
  }

  if (hasStrongIndicators && agenda.length > 20) {
    return {
      quality: "strong",
      message: "Clear agenda",
    };
  }

  return {
    quality: "medium",
    message: "Moderate agenda quality",
  };
};

module.exports = analyzeAgenda;