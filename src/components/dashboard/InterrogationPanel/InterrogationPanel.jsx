import "./InterrogationPanel.css";
import { Panel, SelectField, Button } from "../../common";
import { InfoIcon } from "../../../assets/icons";

/**
 * InterrogationPanel
 * Control card used to select a subject and launch an interrogation
 * round, plus secondary controls for opening a vote and revealing results.
 *
 * @param {object} props
 * @param {{ value: string, label: string }[]} props.subjectOptions - Selectable subjects for interrogation.
 * @param {string} props.selectedSubjectId - Currently selected subject id.
 * @param {(subjectId: string) => void} props.onSelectSubject - Called when the dropdown selection changes.
 * @param {() => void} [props.onInterrogate] - Called when "Interrogate" is clicked.
 * @param {() => void} [props.onOpenVote] - Called when "Open Vote" is clicked.
 * @param {() => void} [props.onReveal] - Called when "Reveal" is clicked.
 * @param {boolean} [props.isRevealDisabled=true] - Whether the Reveal button is disabled.
 */
function InterrogationPanel({
  subjectOptions,
  selectedSubjectId,
  onSelectSubject,
  onInterrogate = () => {},
  onOpenVote = () => {},
  onReveal = () => {},
  isRevealDisabled = true,
}) {
  return (
    <Panel title="Interrogate Subject">
      <div className="interrogation-panel__body">
        <SelectField
          options={subjectOptions}
          value={selectedSubjectId}
          onChange={onSelectSubject}
          ariaLabel="Subject to interrogate"
        />

        <Button variant="solid-green" size="lg" icon={<InfoIcon />} fullWidth onClick={onInterrogate}>
          Interrogate
        </Button>

        <p className="interrogation-panel__hint">Question &amp; timer auto-selected</p>

        <div className="interrogation-panel__secondary-actions">
          <Button variant="outline-green" fullWidth onClick={onOpenVote}>
            Open Vote
          </Button>
          <Button variant="outline-green" fullWidth onClick={onReveal} disabled={isRevealDisabled}>
            Reveal
          </Button>
        </div>
      </div>
    </Panel>
  );
}

export default InterrogationPanel;
