import { useCallback, useEffect, useMemo, useState } from "react";
import { avatarPool, NUM_PLAYER_SLOTS, CLEARANCE_TARGET, cowRarities } from "../data/avatarPool";

export { CLEARANCE_TARGET };

const STORAGE_KEY = "high5-game-roster-v1";
const MAX_LOG_ENTRIES = 50; // keep the log from growing forever

function emptyCows() {
  return { common: 4, uncommon: 2, rare: 0, legendary: 0 };
}

function buildDefaultRecord() {
  return { tier: 1, cows: emptyCows() };
}

function createDefaultState() {
  return { slots: Array(NUM_PLAYER_SLOTS).fill(null), records: {}, log: [] };
}

function loadState() {
  const defaults = createDefaultState();
  if (typeof window === "undefined") return defaults;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const saved = JSON.parse(raw);
    const slots = defaults.slots.map((_, index) => saved.slots?.[index] ?? null);
    return { slots, records: { ...saved.records }, log: saved.log ?? [] };
  } catch (error) {
    console.warn("Could not read saved game roster, starting fresh.", error);
    return defaults;
  }
}

function cowLabel(rarity) {
  return cowRarities.find((entry) => entry.rarity === rarity)?.label.split(" (")[0] ?? rarity;
}

function avatarName(avatarId) {
  return avatarPool.find((avatar) => avatar.id === avatarId)?.name ?? avatarId;
}

function formatTimestamp() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export function usePlayerInventory() {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("Could not save game roster.", error);
    }
  }, [state]);

  // Prepends a new entry to the log, most-recent-first, capped at MAX_LOG_ENTRIES.
  const addLogEntry = useCallback((message, variant = "progress") => {
    setState((prev) => {
      const entry = { id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, message, timestamp: formatTimestamp(), variant };
      return { ...prev, log: [entry, ...prev.log].slice(0, MAX_LOG_ENTRIES) };
    });
  }, []);

  const assignAvatarToSlot = useCallback((slotIndex, avatarId) => {
    setState((prev) => {
      if (prev.slots.includes(avatarId)) return prev;
      const slots = [...prev.slots];
      slots[slotIndex] = avatarId;
      const records = { ...prev.records };
      if (!records[avatarId]) records[avatarId] = buildDefaultRecord();
      const entry = {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        message: `${avatarName(avatarId)} was seated in slot ${slotIndex + 1}.`,
        timestamp: formatTimestamp(),
        variant: "success",
      };
      return { slots, records, log: [entry, ...prev.log].slice(0, MAX_LOG_ENTRIES) };
    });
  }, []);

  const removePlayerFromSlot = useCallback((slotIndex) => {
    setState((prev) => {
      const avatarId = prev.slots[slotIndex];
      if (!avatarId) return prev;
      const slots = [...prev.slots];
      slots[slotIndex] = null;
      const records = { ...prev.records };
      delete records[avatarId];
      const entry = {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        message: `${avatarName(avatarId)} left the game.`,
        timestamp: formatTimestamp(),
        variant: "alert",
      };
      return { slots, records, log: [entry, ...prev.log].slice(0, MAX_LOG_ENTRIES) };
    });
  }, []);

  const adjustCowCount = useCallback((avatarId, rarity, delta) => {
    if (delta === 0) return;
    setState((prev) => {
      const current = prev.records[avatarId] ?? buildDefaultRecord();
      const nextCount = Math.max(0, (current.cows[rarity] ?? 0) + delta);
      const actualDelta = nextCount - (current.cows[rarity] ?? 0);
      const records = {
        ...prev.records,
        [avatarId]: { ...current, cows: { ...current.cows, [rarity]: nextCount } },
      };
      if (actualDelta === 0) return { ...prev, records };
      const verb = actualDelta > 0 ? "gained" : "lost";
      const entry = {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        message: `${avatarName(avatarId)} ${verb} ${Math.abs(actualDelta)} ${cowLabel(rarity)} cow${Math.abs(actualDelta) === 1 ? "" : "s"}.`,
        timestamp: formatTimestamp(),
        variant: actualDelta > 0 ? "reward" : "alert",
      };
      return { ...prev, records, log: [entry, ...prev.log].slice(0, MAX_LOG_ENTRIES) };
    });
  }, []);

  const setPlayerTier = useCallback((avatarId, tier) => {
    setState((prev) => {
      const current = prev.records[avatarId] ?? buildDefaultRecord();
      const records = { ...prev.records, [avatarId]: { ...current, tier } };
      const entry = {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        message: `${avatarName(avatarId)} climbed to Tier ${tier}.`,
        timestamp: formatTimestamp(),
        variant: "progress",
      };
      return { ...prev, records, log: [entry, ...prev.log].slice(0, MAX_LOG_ENTRIES) };
    });
  }, []);

  const resetRoster = useCallback(() => {
    setState(createDefaultState());
  }, []);

  const tradeCows = useCallback((avatarId, giveRarity, giveAmount, receiveRarity, receiveAmount) => {
    setState((prev) => {
      const current = prev.records[avatarId] ?? buildDefaultRecord();
      const nextGiveCount = Math.max(0, (current.cows[giveRarity] ?? 0) - giveAmount);
      const nextReceiveCount = (current.cows[receiveRarity] ?? 0) + receiveAmount;
      const records = {
        ...prev.records,
        [avatarId]: {
          ...current,
          cows: { ...current.cows, [giveRarity]: nextGiveCount, [receiveRarity]: nextReceiveCount },
        },
      };
      const entry = {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        message: `${avatarName(avatarId)} traded ${giveAmount} ${cowLabel(giveRarity)} for ${receiveAmount} ${cowLabel(receiveRarity)} with the Bank.`,
        timestamp: formatTimestamp(),
        variant: "progress",
      };
      return { ...prev, records, log: [entry, ...prev.log].slice(0, MAX_LOG_ENTRIES) };
    });
  }, []);

  const slots = useMemo(
    () =>
      state.slots.map((avatarId, index) => {
        const avatar = avatarId ? avatarPool.find((entry) => entry.id === avatarId) : null;
        if (!avatar) return { slotNumber: index + 1, avatarId: null, player: null };

        const record = state.records[avatarId] ?? buildDefaultRecord();
        const totalCows = Object.values(record.cows).reduce((sum, count) => sum + count, 0);
        return {
          slotNumber: index + 1,
          avatarId,
          player: {
            ...avatar,
            tier: record.tier,
            tierLabel: `Tier ${record.tier}`,
            rarityCounts: record.cows,
            clearanceCurrent: totalCows,
            clearanceTotal: CLEARANCE_TARGET,
          },
        };
      }),
    [state]
  );

  const players = useMemo(() => slots.map((slot) => slot.player).filter(Boolean), [slots]);

  const availableAvatars = useMemo(
    () => avatarPool.filter((avatar) => !state.slots.includes(avatar.id)),
    [state.slots]
  );

  return {
    slots,
    players,
    availableAvatars,
    logEntries: state.log,
    addLogEntry,
    assignAvatarToSlot,
    removePlayerFromSlot,
    adjustCowCount,
    setPlayerTier,
    tradeCows,
    resetRoster,
  };
}