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
  { id: "zara", name: "Zara", role: "The Smuggler" },
  { id: "kimberly", name: "Kimberly", role: "The Scientist" },
];

export const avatarPool = PREMADE_AVATARS.map((avatar) => ({
  ...avatar,
  imageSrc: findAvatarImage(avatar.id),
}));

// One dashboard "slot" per premade avatar — the GM can't seat more
// players than there are avatars to choose from.
export const NUM_PLAYER_SLOTS = avatarPool.length;

export const cowRarities = [
  { rarity: "common", label: "Green (Common)", poolTotal: 46 },
  { rarity: "uncommon", label: "Blue (Uncommon)", poolTotal: 25 },
  { rarity: "rare", label: "Purple (Rare)", poolTotal: 14 },
  { rarity: "legendary", label: "Gold (Legendary)", poolTotal: 6 },
];

export const TIERS = [1, 2, 3];

// Total cows a player needs to collect to be considered "ready to escape".
// Shown as the Clearance Status target in the player profile modal.
export const CLEARANCE_TARGET = 10;
