export const healthTips = [
  {
    id: 1,
    tip: "Drink a full glass of water as soon as you wake up to kickstart your metabolism and rehydrate your body after sleep.",
    timeEstimate: "30 seconds",
    category: "hydration"
  },
  {
    id: 2,
    tip: "Take 5 deep breaths, inhaling for 4 counts and exhaling for 6 counts. This activates your parasympathetic nervous system.",
    timeEstimate: "1 min",
    category: "mindfulness"
  },
  {
    id: 3,
    tip: "Do 10 bodyweight squats right now. This quick movement boosts circulation and energizes your muscles.",
    timeEstimate: "2 min",
    category: "movement"
  },
  {
    id: 4,
    tip: "Eat one serving of colorful vegetables with your next meal. Aim for orange, red, or dark green for maximum nutrients.",
    timeEstimate: "5 min",
    category: "nutrition"
  },
  {
    id: 5,
    tip: "Stand up and stretch your arms overhead, then touch your toes. Hold for 10 seconds to counteract sitting posture.",
    timeEstimate: "1 min",
    category: "movement"
  },
  {
    id: 6,
    tip: "Step outside for 2 minutes and look at something far away. This helps reset your eyes from screen strain.",
    timeEstimate: "2 min",
    category: "wellness"
  },
  {
    id: 7,
    tip: "Write down 3 things you're grateful for today. This simple practice can improve mood and reduce stress.",
    timeEstimate: "3 min",
    category: "mindfulness"
  }
];

export const getRandomTip = () => {
  const today = new Date().getDate();
  const tipIndex = today % healthTips.length;
  return healthTips[tipIndex];
};

export const getTipByDay = (dayNumber) => {
  const tipIndex = (dayNumber - 1) % healthTips.length;
  return healthTips[tipIndex];
};