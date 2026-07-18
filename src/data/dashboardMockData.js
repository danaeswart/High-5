/**
 * Mock data for the Mothership Control dashboard.
 *
 * This file stands in for a future API/data layer. Swap the exported
 * values for real fetched data once the backend is ready — the component
 * props were designed to match these shapes exactly.
 */

export const missionStatus = {
  statusLabel: "System Nominal",
  phaseLabel: "Active",
  phaseDescription:
    "Mothership operations standing by. Awaiting GM input to proceed with abductions.",
  leadingSubjectName: "Laudette",
  activeHerdCount: 111,
  avgClearanceLabel: "10.0 TKN",
};

export const subjects = [
  {
    id: "laudette",
    name: "Laudette",
    tierLabel: "Tier 2",
    rarityCounts: { common: 3, uncommon: 2, rare: 1, legendary: 0 },
    clearanceCurrent: 1,
    clearanceTotal: 3,
  },
  {
    id: "tsungai",
    name: "Tsungai",
    tierLabel: "Tier 1",
    rarityCounts: { common: 5, uncommon: 0, rare: 0, legendary: 0 },
    clearanceCurrent: 5,
    clearanceTotal: 10,
  },
  {
    id: "zara",
    name: "Zara",
    tierLabel: "Tier 2",
    rarityCounts: { common: 2, uncommon: 3, rare: 0, legendary: 0 },
    clearanceCurrent: 3,
    clearanceTotal: 6,
  },
  {
    id: "kimi",
    name: "Kimi",
    tierLabel: "Tier 3",
    rarityCounts: { common: 4, uncommon: 1, rare: 1, legendary: 1 },
    clearanceCurrent: 4,
    clearanceTotal: 5,
  },
];

export const systemLogEntries = [
  {
    id: "log-1",
    message: "TSUNGAI drew Disadvantage card: Engine Trouble — skip next turn!",
    timestamp: "10:52:59",
    variant: "alert",
  },
  {
    id: "log-2",
    message: "LAUDETTE collected a Rare Cow from Tier 2 space.",
    timestamp: "10:52:59",
    variant: "reward",
  },
  {
    id: "log-3",
    message: "ZARA PASSED interrogation! Bonus Clearance earned.",
    timestamp: "10:52:59",
    variant: "success",
  },
  {
    id: "log-4",
    message: "LAUDETTE climbed to Tier 3! Paid toll of 2 cows.",
    timestamp: "10:52:59",
    variant: "progress",
  },
];

export const departureTimer = {
  timeRemainingLabel: "30:00",
  percentageRemaining: 92,
  isRunning: false,
};

export const towerRumble = {
  isAutoOn: true,
};

export const herdPool = [
  { rarity: "common", label: "Green (Common)", count: 46 },
  { rarity: "uncommon", label: "Blue (Uncommon)", count: 25 },
  { rarity: "rare", label: "Purple (Rare)", count: 14 },
  { rarity: "legendary", label: "Gold (Legendary)", count: 6 },
];
