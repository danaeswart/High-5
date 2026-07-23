import { useMemo, useState } from "react";
import "./DashboardPage.css";
import { DashboardLayout } from "../../components/layout";
import {
  MissionStatusPanel,
  LiveSubjectsPanel,
  SystemLogPanel,
  DepartureTimerPanel,
  TowerRumblePanel,
  InterrogationPanel,
  HerdPoolPanel,
  PlayerProfileModal,
  AddPlayerModal,
  TradeRequestModal,
} from "../../components/dashboard";
import { ConfirmModal } from "../../components/common";
import { missionStatus, systemLogEntries, towerRumble } from "../../data/dashboardMockData";
import { cowRarities } from "../../data/avatarPool";
import {
  missionStatus,
  systemLogEntries,
  departureTimer,
  // towerRumble,
  herdPool,
} from "../../data/dashboardMockData";
import { usePlayerInventory } from "../../hooks/usePlayerInventory";

/**
 * DashboardPage
 * The main "Mothership Control" dashboard screen. Composes the mission
 * status hero, live subjects grid, and system log in the main content
 * area, alongside the departure timer, tower rumble, interrogation, and
 * herd pool controls in the right-hand sidebar. Player slots, their cow
 * counts, and their tier come from `usePlayerInventory` (lifted up to
 * App.jsx so the Leaderboard page can share the exact same live state) —
 * clicking an empty slot opens AddPlayerModal to seat a premade avatar,
 * and clicking a filled slot opens PlayerProfileModal so the GM can
 * adjust that player's cows/tier. The Available Herd Pool is derived
 * live from every seated player's cows (poolTotal minus what's been
 * handed out), so it updates automatically whenever a player gains cows
 * or completes a Trade Request. The departure countdown is driven by
 * `useDepartureTimer` (also lifted to App.jsx); the stop-game control
 * opens a confirmation prompt before pausing the timer and navigating to
 * the Leaderboard page.
 *
 * @param {object} props
 * @param {Array} props.slots - Player slots from usePlayerInventory.
 * @param {Array} props.players - Seated players from usePlayerInventory.
 * @param {Array} props.availableAvatars - Avatars not yet seated.
 * @param {Function} props.assignAvatarToSlot
 * @param {Function} props.removePlayerFromSlot
 * @param {Function} props.adjustCowCount
 * @param {Function} props.setPlayerTier
 * @param {Function} props.tradeCows
 * @param {string} props.timeRemainingLabel - Formatted departure countdown, e.g. "12:34".
 * @param {number} props.percentageRemaining - Departure ring fill percentage (0-100).
 * @param {boolean} props.isTimerRunning - Whether the departure countdown is running.
 * @param {() => void} props.onToggleTimer - Toggles the departure countdown play/pause.
 * @param {() => void} props.onStopGame - Called once the GM confirms stopping the game.
 * @param {string} [props.activeSection] - Currently active nav destination, for the nav rail.
 * @param {(section: string) => void} [props.onNavigate] - Nav item click handler.
 */
function DashboardPage({
  slots,
  players,
  availableAvatars,
  assignAvatarToSlot,
  removePlayerFromSlot,
  adjustCowCount,
  setPlayerTier,
  tradeCows,
  timeRemainingLabel,
  percentageRemaining,
  isTimerRunning,
  onToggleTimer,
  onStopGame,
  activeSection,
  onNavigate,
}) {
function DashboardPage({ onForceRumble = () => {} }) {
  const {
    slots,
    players,
    availableAvatars,
    assignAvatarToSlot,
    removePlayerFromSlot,
    adjustCowCount,
    setPlayerTier,
  } = usePlayerInventory();

  const [selectedSubjectId, setSelectedSubjectId] = useState(players[0]?.id ?? "");
  const [activeProfileId, setActiveProfileId] = useState(null);
  const [addPlayerSlotNumber, setAddPlayerSlotNumber] = useState(null);
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [isStopGameConfirmOpen, setIsStopGameConfirmOpen] = useState(false);

  const subjectOptions = useMemo(
    () => players.map((player) => ({ value: player.id, label: `${player.name} — ${player.tierLabel}` })),
    [players]
  );

  const herdPool = useMemo(
    () =>
      cowRarities.map(({ rarity, label, poolTotal }) => {
        const given = players.reduce((sum, player) => sum + (player.rarityCounts[rarity] ?? 0), 0);
        return { rarity, label, count: Math.max(0, poolTotal - given) };
      }),
    [players]
  );

  const activeProfilePlayer = players.find((player) => player.id === activeProfileId) ?? null;

  const handleEndGame = (avatarId) => {
    const slotIndex = slots.findIndex((slot) => slot.avatarId === avatarId);
    if (slotIndex !== -1) removePlayerFromSlot(slotIndex);
    setActiveProfileId(null);
  };

  const handleAddPlayerConfirm = (avatarId) => {
    if (addPlayerSlotNumber !== null) assignAvatarToSlot(addPlayerSlotNumber - 1, avatarId);
    setAddPlayerSlotNumber(null);
  };

  const handleConfirmTrade = (playerId, giveRarity, giveAmount, receiveRarity, receiveAmount) => {
    tradeCows(playerId, giveRarity, giveAmount, receiveRarity, receiveAmount);
    setIsTradeModalOpen(false);
  };

  const handleConfirmStopGame = () => {
    setIsStopGameConfirmOpen(false);
    onStopGame();
  };

  const mainContent = (
    <>
      <MissionStatusPanel
        statusLabel={missionStatus.statusLabel}
        phaseLabel={missionStatus.phaseLabel}
        phaseDescription={missionStatus.phaseDescription}
        leadingSubjectName={missionStatus.leadingSubjectName}
        activeHerdCount={missionStatus.activeHerdCount}
        avgClearanceLabel={missionStatus.avgClearanceLabel}
      />

      <LiveSubjectsPanel
        slots={slots}
        onSelectSubject={setActiveProfileId}
        onAddPlayer={setAddPlayerSlotNumber}
      />

      <SystemLogPanel entries={systemLogEntries} />
    </>
  );

  const sidebarContent = (
    <>
      <DepartureTimerPanel
        timeRemainingLabel={timeRemainingLabel}
        percentageRemaining={percentageRemaining}
        isRunning={isTimerRunning}
        onResume={onToggleTimer}
        onStopGame={() => setIsStopGameConfirmOpen(true)}
      />

      <TowerRumblePanel onForceRumble={onForceRumble} />

      <InterrogationPanel
        subjectOptions={subjectOptions}
        selectedSubjectId={selectedSubjectId}
        onSelectSubject={setSelectedSubjectId}
        onInterrogate={() => console.log(`Interrogate subject: ${selectedSubjectId}`)}
        onOpenTrade={() => setIsTradeModalOpen(true)}
      />

      <HerdPoolPanel herdPool={herdPool} />
    </>
  );

  return (
    <div className="dashboard-page">
      <DashboardLayout
        mainContent={mainContent}
        sidebarContent={sidebarContent}
        activeSection={activeSection}
        onNavigate={onNavigate}
      />

      {activeProfilePlayer && (
        <PlayerProfileModal
          player={activeProfilePlayer}
          onClose={() => setActiveProfileId(null)}
          onAdjustCow={adjustCowCount}
          onChangeTier={setPlayerTier}
          onEndGame={handleEndGame}
        />
      )}

      {addPlayerSlotNumber !== null && (
        <AddPlayerModal
          slotNumber={addPlayerSlotNumber}
          avatarOptions={availableAvatars}
          onConfirm={handleAddPlayerConfirm}
          onClose={() => setAddPlayerSlotNumber(null)}
        />
      )}

      {isTradeModalOpen && players.length > 0 && (
        <TradeRequestModal
          players={players}
          initialPlayerId={selectedSubjectId}
          herdPool={herdPool}
          onConfirm={handleConfirmTrade}
          onClose={() => setIsTradeModalOpen(false)}
        />
      )}

      {isStopGameConfirmOpen && (
        <ConfirmModal
          title="Stop the Game?"
          message="This pauses the departure timer and takes you to the Leaderboard. Player data isn't lost — you can come back to the Dashboard anytime."
          confirmLabel="Stop Game"
          confirmVariant="solid-red"
          onConfirm={handleConfirmStopGame}
          onCancel={() => setIsStopGameConfirmOpen(false)}
        />
      )}
    </div>
  );
}

export default DashboardPage;
