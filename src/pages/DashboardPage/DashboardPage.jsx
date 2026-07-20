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
} from "../../components/dashboard";
import {
  missionStatus,
  systemLogEntries,
  departureTimer,
  towerRumble,
  herdPool,
} from "../../data/dashboardMockData";
import { usePlayerInventory } from "../../hooks/usePlayerInventory";

/**
 * DashboardPage
 * The main "Mothership Control" dashboard screen. Composes the mission
 * status hero, live subjects grid, and system log in the main content
 * area, alongside the departure timer, tower rumble, interrogation, and
 * herd pool controls in the right-hand sidebar. Player slots, their cow
 * counts, and their tier come from `usePlayerInventory`, which persists
 * to localStorage — clicking an empty slot opens AddPlayerModal to seat
 * a premade avatar, and clicking a filled slot opens PlayerProfileModal
 * so the GM can adjust that player's cows/tier.
 */
function DashboardPage() {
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
  const [isTimerRunning, setIsTimerRunning] = useState(departureTimer.isRunning);
  const [activeProfileId, setActiveProfileId] = useState(null);
  const [addPlayerSlotNumber, setAddPlayerSlotNumber] = useState(null);

  const subjectOptions = useMemo(
    () => players.map((player) => ({ value: player.id, label: `${player.name} — ${player.tierLabel}` })),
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
        timeRemainingLabel={departureTimer.timeRemainingLabel}
        percentageRemaining={departureTimer.percentageRemaining}
        isRunning={isTimerRunning}
        onResume={() => setIsTimerRunning((running) => !running)}
        onReset={() => setIsTimerRunning(false)}
      />

      <TowerRumblePanel
        isAutoOn={towerRumble.isAutoOn}
        onForceRumble={() => console.log("Force Rumble triggered")}
      />

      <InterrogationPanel
        subjectOptions={subjectOptions}
        selectedSubjectId={selectedSubjectId}
        onSelectSubject={setSelectedSubjectId}
        onInterrogate={() => console.log(`Interrogate subject: ${selectedSubjectId}`)}
        onOpenVote={() => console.log("Open Vote triggered")}
        onReveal={() => console.log("Reveal triggered")}
      />

      <HerdPoolPanel herdPool={herdPool} />
    </>
  );

  return (
    <div className="dashboard-page">
      <DashboardLayout mainContent={mainContent} sidebarContent={sidebarContent} activeSection="dashboard" />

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
    </div>
  );
}

export default DashboardPage;
