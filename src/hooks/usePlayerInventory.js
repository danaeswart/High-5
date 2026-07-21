import { useCallback, useEffect, useMemo, useState } from "react";
import { avatarPool, NUM_PLAYER_SLOTS, CLEARANCE_TARGET } from "../data/avatarPool";

export { CLEARANCE_TARGET };

const STORAGE_KEY = "high5-game-roster-v1";

function emptyCows() {
  return { common: 4, uncommon: 2, rare: 0, legendary: 0 };
}


function buildDefaultRecord() {
  return { tier: 1, cows: emptyCows() };
}

function createDefaultState() {
  return { slots: Array(NUM_PLAYER_SLOTS).fill(null), records: {} };
}

function loadState() {
  const defaults = createDefaultState();
  if (typeof window === "undefined") return defaults;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const saved = JSON.parse(raw);
    const slots = defaults.slots.map((_, index) => saved.slots?.[index] ?? null);
    return { slots, records: { ...saved.records } };
  } catch (error) {
    console.warn("Could not read saved game roster, starting fresh.", error);
    return defaults;
  }
}

/**
 * usePlayerInventory
 *
 * Local "database" for the game's roster and each seated player's cow
 * inventory (yellow/orange/blue/gold counts) and current tier (1-3). The
 * dashboard has a fixed number of player slots (one per premade avatar);
 * a slot is either empty (no avatar assigned yet) or filled by one of the
 * avatars in `avatarPool`. Reads/writes a single JSON blob to
 * localStorage under the key `high5-game-roster-v1`, so the roster and
 * every cow/tier change survive a page refresh — no backend required.
 * Every newly-added player starts with the same blank inventory: Tier 1
 * and zero cows of each colour.
 */
export function usePlayerInventory() {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("Could not save game roster.", error);
    }
  }, [state]);

  const assignAvatarToSlot = useCallback((slotIndex, avatarId) => {
    setState((prev) => {
      if (prev.slots.includes(avatarId)) return prev;
      const slots = [...prev.slots];
      slots[slotIndex] = avatarId;
      const records = { ...prev.records };
      if (!records[avatarId]) records[avatarId] = buildDefaultRecord();
      return { slots, records };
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
      return { slots, records };
    });
  }, []);

  const adjustCowCount = useCallback((avatarId, rarity, delta) => {
    setState((prev) => {
      const current = prev.records[avatarId] ?? buildDefaultRecord();
      const nextCount = Math.max(0, (current.cows[rarity] ?? 0) + delta);
      return {
        ...prev,
        records: {
          ...prev.records,
          [avatarId]: { ...current, cows: { ...current.cows, [rarity]: nextCount } },
        },
      };
    });
  }, []);

  const setPlayerTier = useCallback((avatarId, tier) => {
    setState((prev) => {
      const current = prev.records[avatarId] ?? buildDefaultRecord();
      return { ...prev, records: { ...prev.records, [avatarId]: { ...current, tier } } };
    });
  }, []);

  // Wipes every seated player and their inventory, returning the roster to
  // its empty starting state. Used by the "Restart Game" button on the
  // Leaderboard page once the GM confirms they want to start a new game.
  const resetRoster = useCallback(() => {
    setState(createDefaultState());
  }, []);

  // Trade Request: hand back `giveAmount` cows of `giveRarity` in exchange
  // for `receiveAmount` cows of `receiveRarity` (drawn from the herd
  // pool). Both sides of the trade are applied atomically so the player's
  // cows (and therefore the derived available herd pool) never briefly
  // show an inconsistent total.
  const tradeCows = useCallback((avatarId, giveRarity, giveAmount, receiveRarity, receiveAmount) => {
    setState((prev) => {
      const current = prev.records[avatarId] ?? buildDefaultRecord();
      const nextGiveCount = Math.max(0, (current.cows[giveRarity] ?? 0) - giveAmount);
      const nextReceiveCount = (current.cows[receiveRarity] ?? 0) + receiveAmount;
      return {
        ...prev,
        records: {
          ...prev.records,
          [avatarId]: {
            ...current,
            cows: { ...current.cows, [giveRarity]: nextGiveCount, [receiveRarity]: nextReceiveCount },
          },
        },
      };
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
    assignAvatarToSlot,
    removePlayerFromSlot,
    adjustCowCount,
    setPlayerTier,
    tradeCows,
    resetRoster,
  };
}
