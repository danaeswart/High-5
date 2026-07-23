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

export const towerRumble = {
  isAutoOn: true,
};

export const subjects = [
  {
    id: "laudette",
    name: "Laudette",
    tierLabel: "Tier 2",
    rarityCounts: { common: 4, uncommon: 2, rare: 0, legendary: 0 },
    clearanceCurrent: 1,
    clearanceTotal: 3,
  },
  {
    id: "tsungai",
    name: "Tsungai",
    tierLabel: "Tier 1",
    rarityCounts: { common: 4, uncommon: 2, rare: 0, legendary: 0 },
    clearanceCurrent: 5,
    clearanceTotal: 10,
  },
  {
    id: "william",
    name: "William",
    tierLabel: "Tier 1",
    rarityCounts: { common: 4, uncommon: 2, rare: 0, legendary: 0 },
    clearanceCurrent: 3,
    clearanceTotal: 6,
  },
  {
    id: "anzel",
    name: "Anzel",
    tierLabel: "Tier 1",
    rarityCounts: { common: 4, uncommon: 1, rare: 0, legendary: 0},
    clearanceCurrent: 4,
    clearanceTotal: 5,
  },
   {
    id: "welmarie",
    name: "Welmarie",
    tierLabel: "Tier 1",
    rarityCounts: { common: 4, uncommon: 1, rare: 0, legendary: 0},
    clearanceCurrent: 4,
    clearanceTotal: 5,
  },
];

