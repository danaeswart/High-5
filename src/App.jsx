import { useState } from "react";
import DashboardPage from "./pages/DashboardPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import { usePlayerInventory } from "./hooks/usePlayerInventory";
import { useDepartureTimer } from "./hooks/useDepartureTimer";
import RumbleScreenPage from './pages/RumbleScreenPage'

const NAVIGABLE_PAGES = new Set(["dashboard", "leaderboard"]);

/**
 * App
 * Owns the two hooks that back the whole game — `usePlayerInventory`
 * (roster/cows/tiers) and `useDepartureTimer` (the departure countdown)
 * — so both DashboardPage and LeaderboardPage always read/write the same
 * live state, and the leaderboard rankings stay accurate no matter which
 * screen the GM is on. There's no router: `currentPage` is simple local
 * state, switched either via the nav rail or automatically when the GM
 * confirms stopping the game (which jumps to the Leaderboard).
 */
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

  return (
    <DashboardPage
      slots={inventory.slots}
      players={inventory.players}
      availableAvatars={inventory.availableAvatars}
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

// export default App;
//   const [activeScreen, setActiveScreen] = useState('dashboard')

//   if (activeScreen === 'rumble') {
//     return <RumbleScreenPage onBackToDashboard={() => setActiveScreen('dashboard')} />
//   }

//   return <DashboardPage onForceRumble={() => setActiveScreen('rumble')} />
// }

export default App;
