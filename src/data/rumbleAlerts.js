export const rumbleAlerts = [
  {
    id: "supply-drop",
    headline: "SUPPLY DROP",
    body: "A cargo pod bursts open in your sector.",
    detail: "All players collect 1 cow from the level they are currently on.",
    accent: "green",
  },
  {
    id: "wormhole-swap",
    headline: "WORMHOLE SWAP",
    body: "A wormhole scrambles everyone's cargo.",
    detail: "Each player is forced to trade with one other player.",
    accent: "red",
  },
 
  {
    id: "gravity-flip",
    headline: "GRAVITY FLIP",
    body: "The ship suddenly turns upside down. Herds got a little mixed up.",
    detail: "Pass your entire herd to the player on your left.",
    accent: "red",
  },


  {
    id: "space-pirates",
    headline: "SPACE PIRATES",
    body: "Raiders have boarded the ship.",
    detail: "The player with the largest herd loses 2 cows of their choice.",
    accent: "red",
  },
  {
    id: "cosmic-charity",
    headline: "COSMIC CHARITY",
    body: "The Galactic Council demands fairness.",
    detail: "The player with the smallest herd gains 2 cows from the the player with the most.",
    accent: "orange",
  },
  {
    id: "cow-stampede",
    headline: "COW STAMPEDE",
    body: "The herd has broken loose.",
    detail: "Everyone passes 2 cows to the player on their right.",
    accent: "orange",
  },
  {
    id: "astroid-field",
    headline: "ASTROID FIELD",
    body: "The ship has been rattled by a meteor shower.",
    detail: "Steal 1 cow from the player on your left (can't be gold ).",
    accent: "orange",
  },
  // {
  //   id: "quantum-boost",
  //   headline: "QUANTUM BOOST",
  //   body: "Your engines surge with alien energy.",
  //   detail: "All players move up 1 level for free.",
  //   accent: "green",
  // },
  {
    id: "black-hole-tax",
    headline: "BLACK HOLE TAX",
    body: "The galaxy demands payment.",
    detail: "Everyone returns their highest level cow to the herd pool.",
    accent: "red",
  },
  {
    id: "meteor-shower",
    headline: "METEOR SHOWER",
    body: "The cargo bays take a direct hit.",
    detail: "Everyone sacrifice one cow.",
    accent: "red",
  },
  {
    id: "galactic-lottery",
    headline: "GALACTIC LOTTERY",
    body: "Today's lucky traders have been selected.",
    detail: "Each player draws 2 cows.",
    accent: "green",
  },
  {
    id: "ufo-tax",
    headline: "UFO TAX",
    body: "YoU cAn'T pArK dA cAr ThErE. UFO parking ticket.",
    detail: "Offer one cow to the table.",
    accent: "orange",
  },
  {
    id: "hyperspace-glitch",
    headline: "HYPERSPACE GLITCH",
    body: "Reality skips a beat.",
    detail: "All players move 2 spaces forward",
    accent: "green",
  },
    {
    id: "hyperspace-glitch2",
    headline: "BLACK HOLE",
    body: "Black hole bends space and time.",
    detail: "All players move 4 spaces backward",
    accent: "RED",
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