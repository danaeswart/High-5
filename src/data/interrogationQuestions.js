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
    id: "baby-cow",
    question: "What is a baby cow called?",
    options: ["Kid", "Calf", "Foal", "Cub"],
    correctIndex: 1,
  },
  {
    id: "cow-stomachs",
    question: "How many stomach compartments does a cow have?",
    options: ["1", "2", "4", "6"],
    correctIndex: 2,
  },
  {
    id: "cow-sleep",
    question: "On average, how many hours a day does a cow sleep?",
    options: ["1 hour", "4 hours", "8 hours", "12 hours"],
    correctIndex: 1,
  },
  {
    id: "cow-breeds",
    question: "Which of these is a real cattle breed?",
    options: ["Angus", "Palomino", "Merino", "Leghorn"],
    correctIndex: 0,
  },
  {
    id: "cow-color-vision",
    question: "Are cows colorblind to the color red?",
    options: ["Yes", "No", "Only at night", "Only calves"],
    correctIndex: 0,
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