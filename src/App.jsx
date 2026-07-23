import { useState } from "react";
import DashboardPage from "./pages/DashboardPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import RumbleScreenPage from "./pages/RumbleScreenPage"; // ADD THIS
import { usePlayerInventory } from "./hooks/usePlayerInventory";
import { useDepartureTimer } from "./hooks/useDepartureTimer";

const NAVIGABLE_PAGES = new Set(["dashboard", "leaderboard", "rumble"]); // ADD "rumble"

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const inventory = usePlayerInventory();
  const timer = useDepartureTimer();

  const handleNavigate = (page) => {
    if (NAVIGABLE_PAGES.has(page)) setCurrentPage(page);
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

  // ADD THIS BLOCK
  if (currentPage === "rumble") {
    return <RumbleScreenPage onBackToDashboard={() => setCurrentPage("dashboard")} />;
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
      onStopGame={handleStopGame}
      activeSection={currentPage}
      onNavigate={handleNavigate}
    />
  );
}

export default App;