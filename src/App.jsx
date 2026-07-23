import { useState } from "react";
import DashboardPage from "./pages/DashboardPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import RulesPage from "./pages/RulesPage";
import RumbleScreenPage from "./pages/RumbleScreenPage";
import { usePlayerInventory } from "./hooks/usePlayerInventory";
import { useDepartureTimer } from "./hooks/useDepartureTimer";
import { pickRandomAlert } from "./data/rumbleAlerts";


const NAVIGABLE_PAGES = new Set(["dashboard", "leaderboard", "rumble", "rules"]);

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [activeRumbleAlert, setActiveRumbleAlert] = useState(null); // ADD THIS
  const inventory = usePlayerInventory();
  const timer = useDepartureTimer();

  const handleNavigate = (page) => {
    if (NAVIGABLE_PAGES.has(page)) setCurrentPage(page);
  };

  // ADD THIS — picks the alert once, logs it, then navigates
  const handleTriggerRumble = () => {
    const alert = pickRandomAlert();
    setActiveRumbleAlert(alert);
    inventory.addLogEntry(
      `Tower Rumble: ${alert.headline}${alert.detail ? ` — ${alert.detail}` : ""}`,
      "alert"
    );
    setCurrentPage("rumble");
  };

  // ADD THIS — used when the GM rolls a new alert from within the rumble screen
  const handleRerollRumble = (alert) => {
    setActiveRumbleAlert(alert);
    inventory.addLogEntry(
      `Tower Rumble: ${alert.headline}${alert.detail ? ` — ${alert.detail}` : ""}`,
      "alert"
    );
  };

  const handleStopGame = () => {
    timer.pause();
    setCurrentPage("leaderboard");
  };

  const handleRestartGame = () => {
    inventory.resetRoster();
    timer.resetTimer();
    setCurrentPage("dashboard");
  };

  if (currentPage === "leaderboard") {
    return (
      <LeaderboardPage
        players={inventory.players}
        onRestartGame={handleRestartGame}
        activeSection={currentPage}
        onNavigate={handleNavigate}
      />
    );
  }

  if (currentPage === "rumble") {
    return (
      <RumbleScreenPage
        alert={activeRumbleAlert}
        onRollNewAlert={handleRerollRumble}
        onBackToDashboard={() => setCurrentPage("dashboard")}
      />
    );
  }
  if (currentPage === "rules") {
  return (
    <RulesPage
      onBack={() => setCurrentPage("dashboard")}
      activeSection={currentPage}
      onNavigate={handleNavigate}
    />
  );
}

  return (
    <DashboardPage
      slots={inventory.slots}
      players={inventory.players}
      availableAvatars={inventory.availableAvatars}
      logEntries={inventory.logEntries}
      addLogEntry={inventory.addLogEntry}
      assignAvatarToSlot={inventory.assignAvatarToSlot}
      removePlayerFromSlot={inventory.removePlayerFromSlot}
      adjustCowCount={inventory.adjustCowCount}
      setPlayerTier={inventory.setPlayerTier}
      tradeCows={inventory.tradeCows}
      timeRemainingLabel={timer.timeRemainingLabel}
      percentageRemaining={timer.percentageRemaining}
      isTimerRunning={timer.isRunning}
      onToggleTimer={timer.toggleRunning}
      onTriggerRumble={handleTriggerRumble}
      onStopGame={handleStopGame}
      activeSection={currentPage}
      onNavigate={handleNavigate}
    />
  );
}

export default App;