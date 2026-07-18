import "./LiveSubjectsPanel.css";
import { Panel } from "../../common";
import SubjectCard from "../SubjectCard";

/**
 * LiveSubjectsPanel
 * Displays the grid of currently active abduction subjects. Each subject
 * is rendered as a SubjectCard; clicking one is intended to open that
 * subject's full profile (wired up by the parent page).
 *
 * @param {object} props
 * @param {Array<{
 *   id: string,
 *   name: string,
 *   tierLabel: string,
 *   rarityCounts: { common: number, uncommon: number, rare: number, legendary: number },
 *   clearanceCurrent: number,
 *   clearanceTotal: number
 * }>} props.subjects - Subjects to display.
 * @param {(subjectId: string) => void} [props.onSelectSubject] - Called with a subject's id when its card is clicked.
 */
function LiveSubjectsPanel({ subjects, onSelectSubject = () => {} }) {
  return (
    <Panel
      title={`Live Subjects (${subjects.length})`}
      headerAction={<span>Click a card to view profile</span>}
    >
      <div className="live-subjects-panel__grid">
        {subjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            name={subject.name}
            tierLabel={subject.tierLabel}
            rarityCounts={subject.rarityCounts}
            clearanceCurrent={subject.clearanceCurrent}
            clearanceTotal={subject.clearanceTotal}
            onSelect={() => onSelectSubject(subject.id)}
          />
        ))}
      </div>
    </Panel>
  );
}

export default LiveSubjectsPanel;
