import { useMemo, useState } from "react";
import "./DashboardPage.css";
import { DashboardLayout } from "../../components/layout";
import { pickRandomQuestion } from "../../data/interrogationQuestions";
import {useEffect} from "react";
import {
  MissionStatusPanel,
  LiveSubjectsPanel,
  SystemLogPanel,
  DepartureTimerPanel,
  TowerRumblePanel,
  InterrogationPanel,
    InterrogationModal,
  HerdPoolPanel,
  PlayerProfileModal,
  AddPlayerModal,
  TradeRequestModal,
} from "../../components/dashboard";
import { ConfirmModal } from "../../components/common";
import { missionStatus, towerRumble } from "../../data/dashboardMockData";
import missionAlienImage from "../../assets/images/mission-alien.png";
import { cowRarities, RARITY_VALUES } from "../../data/avatarPool";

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
    logEntries,
  addLogEntry,
   onTriggerRumble, 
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
  const [selectedSubjectId, setSelectedSubjectId] = useState(players[0]?.id ?? "");


  const [activeProfileId, setActiveProfileId] = useState(null);
  const [addPlayerSlotNumber, setAddPlayerSlotNumber] = useState(null);
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [isStopGameConfirmOpen, setIsStopGameConfirmOpen] = useState(false);
  const [interrogationSession, setInterrogationSession] = useState(null); // { player, question }
 const [drawnCardType, setDrawnCardType] = useState(null); // "advantage" | "disadvantage" | null


  // ADD THIS — keeps selectedSubjectId valid as players are added/removed
  useEffect(() => {
    const stillValid = players.some((player) => player.id === selectedSubjectId);
    if (!stillValid && players.length > 0) {
      setSelectedSubjectId(players[0].id);
    }
  }, [players, selectedSubjectId]);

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

  const leadingPlayer = useMemo(() => {
  if (players.length === 0) return null;

  const weightedValue = (player) =>
    Object.entries(player.rarityCounts).reduce(
      (sum, [rarity, count]) => sum + count * (RARITY_VALUES[rarity] ?? 0),
      0
    );

  return players.reduce((leader, player) => {
    if (player.tier !== leader.tier) return player.tier > leader.tier ? player : leader;
    return weightedValue(player) > weightedValue(leader) ? player : leader;
  });
}, [players]);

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
  leadingSubjectName={leadingPlayer?.name ?? "—"}
  activeHerdCount={missionStatus.activeHerdCount}
  avgClearanceLabel={missionStatus.avgClearanceLabel}
  alienImageSrc={missionAlienImage}
/>

      <LiveSubjectsPanel
        slots={slots}
        onSelectSubject={setActiveProfileId}
        onAddPlayer={setAddPlayerSlotNumber}
      />

      <SystemLogPanel entries={logEntries} />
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

      <TowerRumblePanel
  isAutoOn={towerRumble.isAutoOn}
  onForceRumble={onTriggerRumble}
/>

     <InterrogationPanel
  subjectOptions={subjectOptions}
  selectedSubjectId={selectedSubjectId}
  onSelectSubject={setSelectedSubjectId}
  onInterrogate={() => {
    const subject = players.find((player) => player.id === selectedSubjectId);
    if (!subject) return;
    setInterrogationSession({ player: subject, question: pickRandomQuestion() });
  }}
  onOpenTrade={() => setIsTradeModalOpen(true)}
  onDrawCard={() => {
    const type = Math.random() < 0.5 ? "advantage" : "disadvantage";
    setDrawnCardType(type);
    addLogEntry(`Card drawn: ${type === "advantage" ? "Advantage" : "Disadvantage"}`, type === "advantage" ? "reward" : "alert");
  }}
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

      {drawnCardType && (
  <div className="draw-card-modal__overlay" onClick={() => setDrawnCardType(null)}>
    <div
      className={`draw-card-modal ${drawnCardType === "advantage" ? "draw-card-modal--advantage" : "draw-card-modal--disadvantage"}`}
      onClick={(event) => event.stopPropagation()}
    >
      <h2 className="draw-card-modal__text">
        {drawnCardType === "advantage" ? "Pull an Advantage card" : "Pull a Disadvantage card"}
      </h2>
      <button type="button" className="draw-card-modal__close" onClick={() => setDrawnCardType(null)}>
        Continue
      </button>
    </div>
  </div>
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

      {interrogationSession && (
  <InterrogationModal
    player={interrogationSession.player}
    question={interrogationSession.question}
    onClose={() => setInterrogationSession(null)}
    onCorrect={() => {
      addLogEntry(`${interrogationSession.player.name} passed interrogation!`, "success");
    }}
    onWrong={(rarity) => {
      const label = cowRarities.find((entry) => entry.rarity === rarity)?.label.split(" (")[0] ?? rarity;
      adjustCowCount(interrogationSession.player.id, rarity, -1);
      addLogEntry(`${interrogationSession.player.name} failed interrogation and forfeited 1 ${label} cow.`, "alert");
    }}

    
  />
)}

    </div>
  );
}

export default DashboardPage;
