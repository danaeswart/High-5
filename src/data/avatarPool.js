/**
 * Premade avatar roster for the cow-tracking game.
 *
 * There's no backend/database here on purpose — this file only holds the
 * static list of pre-made avatars the GM can pick from when adding a
 * player to an open slot on the dashboard, plus the shared game rules
 * (cow colours and their pool totals, valid tiers, and the clearance
 * target). Live game state (which avatars are currently playing, their
 * cow counts, and their tier) is created and persisted by
 * `usePlayerInventory` (see src/hooks/usePlayerInventory.js), which
 * stores everything in the browser's localStorage.
 *
 * To add real avatar art: drop an image file named `<id>.png` (or .jpg/
 * .jpeg/.webp) into `src/assets/images/avatars/` — e.g. `laudette.png` —
 * and it will be picked up automatically below. Until then, AvatarThumbnail
 * renders a plain placeholder square.
 */

const avatarImages = import.meta.glob("../assets/images/avatars/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

function findAvatarImage(id) {
  const match = Object.entries(avatarImages).find(([path]) => path.includes(`/${id}.`));
  return match?.[1];
}

const PREMADE_AVATARS = [
  { id: "laudette", name: "Laudette", role: "The Broker" },
  { id: "tsungai", name: "Tsungai", role: "The Mechanic" },
  { id: "anzel", name: "Anzel", role: "The Smuggler" },
  { id: "william", name: "William", role: "The Scientist" },
    { id: "welmarie", name: "Welmarie", role: "The Killer" },
];

export const avatarPool = PREMADE_AVATARS.map((avatar) => ({
  ...avatar,
  imageSrc: findAvatarImage(avatar.id),
}));

// One dashboard "slot" per premade avatar — the GM can't seat more
// players than there are avatars to choose from.
export const NUM_PLAYER_SLOTS = avatarPool.length;

export const cowRarities = [
  { rarity: "common", label: "Yellow (Common)", poolTotal: 46 },
  { rarity: "uncommon", label: "Orange (Uncommon)", poolTotal: 25 },
  { rarity: "rare", label: "Blue (Rare)", poolTotal: 14 },
  { rarity: "legendary", label: "Gold (Legendary)", poolTotal: 6 },
];

export const TIERS = [1, 2, 3];

// Total cows a player needs to collect to be considered "ready to escape".
// Shown as the Clearance Status target in the player profile modal.
export const CLEARANCE_TARGET = 10;

// Trade Request / Bank rate rules: cows can be traded "up" to ANY higher
// rarity tier (not just the next one) by handing back a fixed number of
// the lower tier per cow received, drawn from the available herd pool.
// The rate for skipping tiers compounds: TRADE_EXCHANGE_RATE raised to
// the number of tiers being skipped (e.g. common -> uncommon is 3:1,
// common -> rare skips one tier so it's 3^2 = 9:1, common -> legendary
// skips two tiers so it's 3^3 = 27:1).
export const TRADE_CHAIN = ["common", "uncommon", "rare", "legendary"];
export const TRADE_EXCHANGE_RATE = 3;

// The full "Bank rate" table — every valid give/receive rarity pair with
// its computed exchange rate. Generated from TRADE_CHAIN/TRADE_EXCHANGE_RATE
// so the Trade Request modal's Convert dropdown and rate table always stay
// in sync automatically if those constants ever change.
export const TRADE_CONVERSIONS = TRADE_CHAIN.flatMap((giveRarity, giveIndex) =>
  TRADE_CHAIN.slice(giveIndex + 1).map((receiveRarity, offset) => ({
    giveRarity,
    receiveRarity,
    giveAmount: TRADE_EXCHANGE_RATE ** (offset + 1),
    receiveAmount: 1,
  }))
);

// Relative worth of each cow colour, used to rank players on the
// Leaderboard page (combined with their tier). Yellow (common) is the
// least valuable, Gold (legendary) is the most valuable, matching
// TRADE_CHAIN's low-to-high ordering.
export const RARITY_VALUES = TRADE_CHAIN.reduce((values, rarity, index) => {
  values[rarity] = index + 1;
  return values;
}, {});
