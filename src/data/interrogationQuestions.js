/**
 * Interrogation question bank.
 *
 * Each entry is one multiple-choice question the Interrogation modal can
 * ask when the GM interrogates a subject. The modal picks one at random
 * each time it's opened. Add, remove, or edit entries here without
 * touching any component code.
 *
 * Fields:
 *   id            - unique string, used as the React key and to avoid
 *                   repeating the same question twice in a row
 *   question      - the question text
 *   options       - array of exactly 4 answer strings, in A/B/C/D order
 *   correctIndex  - index (0-3) into `options` of the correct answer
 */

export const interrogationQuestions = [
  {
    id: "spoon-weapon",
    question: "If you had to kill an alien instantly, which weapon would you use?",
    options: ["A spoon", "A rocket launcher", "Strongly worded letter", "Interpretive dance"],
    correctIndex: 0,
  },
  {
    id: "cow-abduction-reason",
    question: "Why do aliens actually abduct cows?",
    options: [
      "They're bored",
      "Cows make great snacks",
      "Cows are secretly the government",
      "It's a dare",
    ],
    correctIndex: 1,
  },
  {
    id: "escape-plan",
    question: "Best way to escape a UFO mid-flight?",
    options: [
      "Ask nicely",
      "Fake a stomach ache",
      "Challenge the alien to a dance-off",
      "Just don't, you're in space",
    ],
    correctIndex: 3,
  },
  {
    id: "cow-stomachs",
    question: "How many stomach compartments does a cow have?",
    options: ["1", "2", "4", "6"],
    correctIndex: 2,
  },
  {
    id: "alien-weakness",
    question: "What is every alien's greatest weakness?",
    options: ["Sunlight", "Small talk", "Wifi passwords", "Being complimented"],
    correctIndex: 3,
  },
  {
    id: "cow-sleep",
    question: "On average, how many hours a day does a cow sleep?",
    options: ["1 hour", "4 hours", "8 hours", "12 hours"],
    correctIndex: 1,
  },
  {
    id: "ufo-parking",
    question: "Where does a UFO legally park on Earth?",
    options: ["Anywhere, it's a UFO", "Disabled parking, no shame", "Crop circle", "Behind Walmart"],
    correctIndex: 2,
  },
  {
    id: "cow-breeds",
    question: "Which of these is a real cattle breed?",
    options: ["Angus", "Palomino", "Merino", "Leghorn"],
    correctIndex: 0,
  },
  {
    id: "confess-first",
    question: "Under interrogation, what would you confess to first?",
    options: [
      "Everything, immediately",
      "Nothing, I'm a vault",
      "Something completely unrelated",
      "I'd try to negotiate snacks",
    ],
    correctIndex: 1,
  },
  {
    id: "cow-color-vision",
    question: "Are cows colorblind to the color red?",
    options: ["Yes", "No", "Only at night", "Only calves"],
    correctIndex: 0,
  },
  {
    id: "worst-abductee",
    question: "What would make you the worst possible abductee?",
    options: [
      "I'd try to make friends with them",
      "I'd complain about the seating",
      "I'd ask to be returned early",
      "All of the above, honestly",
    ],
    correctIndex: 3,
  },
];

// Picks a random question, optionally avoiding a repeat of `excludeId`.
export function pickRandomQuestion(excludeId) {
  if (interrogationQuestions.length === 1) return interrogationQuestions[0];
  let next = interrogationQuestions[Math.floor(Math.random() * interrogationQuestions.length)];
  while (next.id === excludeId) {
    next = interrogationQuestions[Math.floor(Math.random() * interrogationQuestions.length)];
  }
  return next;
}