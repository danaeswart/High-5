import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "high5-departure-timer-v1";

// Real-world duration of the countdown to mothership departure.
const DEFAULT_TOTAL_SECONDS = 30 * 60;

function loadState(totalSeconds) {
  const defaults = { remainingSeconds: totalSeconds, isRunning: false };
  if (typeof window === "undefined") return defaults;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const saved = JSON.parse(raw);
    const remainingSeconds =
      typeof saved.remainingSeconds === "number"
        ? Math.min(totalSeconds, Math.max(0, saved.remainingSeconds))
        : totalSeconds;
    // Never resume as "running" after a page refresh — the GM has to
    // press play again, same as any paused timer.
    return { remainingSeconds, isRunning: false };
  } catch (error) {
    console.warn("Could not read saved departure timer, starting fresh.", error);
    return defaults;
  }
}

function formatTime(totalSeconds) {
  const clamped = Math.max(0, totalSeconds);
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/**
 * useDepartureTimer
 *
 * Drives the real countdown shown in the DepartureTimerPanel. Ticks down
 * once per second while running, persists the remaining time to
 * localStorage (under `high5-departure-timer-v1`) so a page refresh
 * doesn't lose progress, and auto-pauses at zero.
 *
 * @param {number} [totalSeconds] - Full countdown length in seconds.
 */
export function useDepartureTimer(totalSeconds = DEFAULT_TOTAL_SECONDS) {
  const [state, setState] = useState(() => loadState(totalSeconds));

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ remainingSeconds: state.remainingSeconds }));
    } catch (error) {
      console.warn("Could not save departure timer.", error);
    }
  }, [state.remainingSeconds]);

  useEffect(() => {
    if (!state.isRunning) return undefined;

    const intervalId = setInterval(() => {
      setState((prev) => {
        if (!prev.isRunning) return prev;
        const nextRemaining = Math.max(0, prev.remainingSeconds - 1);
        if (nextRemaining === 0) return { remainingSeconds: 0, isRunning: false };
        return { ...prev, remainingSeconds: nextRemaining };
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [state.isRunning]);

  const toggleRunning = useCallback(() => {
    setState((prev) => {
      if (prev.remainingSeconds <= 0) return prev;
      return { ...prev, isRunning: !prev.isRunning };
    });
  }, []);

  const pause = useCallback(() => {
    setState((prev) => (prev.isRunning ? { ...prev, isRunning: false } : prev));
  }, []);

  const resetTimer = useCallback(() => {
    setState({ remainingSeconds: totalSeconds, isRunning: false });
  }, [totalSeconds]);

  const percentageRemaining = Math.round((state.remainingSeconds / totalSeconds) * 100);

  return {
    remainingSeconds: state.remainingSeconds,
    isRunning: state.isRunning,
    percentageRemaining,
    timeRemainingLabel: formatTime(state.remainingSeconds),
    toggleRunning,
    pause,
    resetTimer,
  };
}
