/**
 * Rumble alert content.
 *
 * Each entry is one full-screen alert the Rumble Screen can show when the
 * GM forces (or the game auto-triggers) a Tower Rumble. The screen picks
 * one at random every time it's shown — add, remove, or edit entries here
 * without touching any component code.
 *
 * Fields:
 *   id        - unique string, used as the React key
 *   eyebrow   - small label above the headline (defaults to "RUMBLE ALERT")
 *   headline  - the big colored line
 *   body      - supporting line under the headline
 *   accent    - "orange" | "green" | "red" — maps to the matching
 *               --color-accent-* token in styles/variables.css
 *   buttonLabel - optional CTA text; omit for alerts with no action
 */

export const rumbleAlerts = [
  {
    id: "tower-rumble",
    headline: "TOWER RUMBLE",
    body: "The mothership shudders. Every subject on board feels it.",
    accent: "orange",
    buttonLabel: "ACKNOWLEDGE",
  },
  {
    id: "time-warp",
    headline: "TIME WARP",
    body: "The clock just folded in on itself. Turn timer cut in half.",
    accent: "green",
  },
  {
    id: "predator-sighted",
    headline: "PREDATOR SIGHTED",
    body: "Something is stalking the corridors. Return to a safe zone.",
    accent: "red",
  },
  {
    id: "herd-surge",
    headline: "HERD SURGE",
    body: "A fresh batch of cows has been released into the herd pool.",
    accent: "green",
  },
  {
    id: "toll-doubled",
    headline: "TOLL DOUBLED",
    body: "Climbing a tier costs double cows for the rest of this round.",
    accent: "red",
    buttonLabel: "UNDERSTOOD",
  },
  {
    id: "clearance-bonus",
    headline: "CLEARANCE BONUS",
    body: "Every subject still aboard gains bonus clearance progress.",
    accent: "orange",
  },
];