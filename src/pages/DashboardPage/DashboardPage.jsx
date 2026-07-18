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
} from "../../components/dashboard";
import {
  missionStatus,
  subjects,
  systemLogEntries,
  departureTimer,
  towerRumble,
  herdPool,
} from "../../data/dashboardMockData";

/**
 * DashboardPage
 * The main "Mothership Control" dashboard screen. Composes the mission
 * status hero, live subjects grid, and system log in the main content
 * area, alongside the departure timer, tower rumble, interrogation, and
 * herd pool controls in the right-hand sidebar.
 */
function DashboardPage() {
  const [selectedSubjectId, setSelectedSubjectId] = useState(subjects[0]?.id ?? "");
  const [isTimerRunning, setIsTimerRunning] = useState(departureTimer.isRunning);

  const subjectOptions = useMemo(
    () => subjects.map((subject) => ({ value: subject.id, label: `${subject.name} — ${subject.tierLabel}` })),
    []
  );

  const handleSelectSubjectProfile = (subjectId) => {
    // Placeholder until the subject profile screen exists.
    console.log(`View profile for subject: ${subjectId}`);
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

      <LiveSubjectsPanel subjects={subjects} onSelectSubject={handleSelectSubjectProfile} />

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
    </div>
  );
}

export default DashboardPage;
