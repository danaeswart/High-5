export const rumbleAlerts = [
  {
    id: "tower-rumble",
    headline: "TOWER RUMBLE",
    body: "The mothership shudders. Every subject on board feels it.",
    detail: "All players lose 1 cow of their choice.",
    accent: "orange",
  },
  {
    id: "time-warp",
    headline: "TIME WARP",
    body: "The clock just folded in on itself.",
    detail: "Turn timer cut in half for this round.",
    accent: "green",
  },
  {
    id: "predator-sighted",
    headline: "PREDATOR SIGHTED",
    body: "Something is stalking the corridors.",
    detail: "Return to a safe zone immediately.",
    accent: "red",
  },
  {
    id: "herd-surge",
    headline: "HERD SURGE",
    body: "A fresh batch of cows has been released.",
    detail: "The herd pool gains 5 common cows.",
    accent: "green",
  },
  {
    id: "toll-doubled",
    headline: "TOLL DOUBLED",
    body: "Climbing a tier costs double this round.",
    detail: "All tier-up tolls are doubled until the next rumble.",
    accent: "red",
  },
  {
    id: "clearance-bonus",
    headline: "CLEARANCE BONUS",
    body: "Every subject still aboard gains bonus progress.",
    detail: "All players advance their clearance by 1.",
    accent: "orange",
  },
  {
    id: "alien-promotion",
    headline: "ALIEN PROMOTION",
    body: "THE ALIEN GAME MASTER IS IMPRESSED.",
    detail: "All players advance 1 level.",
    accent: "orange",
  },
];


export function pickRandomAlert(excludeId) {
  if (rumbleAlerts.length === 1) return rumbleAlerts[0];
  let next = rumbleAlerts[Math.floor(Math.random() * rumbleAlerts.length)];
  while (next.id === excludeId) {
    next = rumbleAlerts[Math.floor(Math.random() * rumbleAlerts.length)];
  }
  return next;
}