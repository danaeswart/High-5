import "./InterrogationPanel.css";
import { Panel, SelectField, Button } from "../../common";
import { InfoIcon, RefreshIcon } from "../../../assets/icons";

/**
 * InterrogationPanel
 * Control card used to select a subject and launch an interrogation
 * round, plus a secondary control to open a cow Trade Request for that
 * subject.
 *
 * @param {object} props
 * @param {{ value: string, label: string }[]} props.subjectOptions - Selectable subjects for interrogation.
 * @param {string} props.selectedSubjectId - Currently selected subject id.
 * @param {(subjectId: string) => void} props.onSelectSubject - Called when the dropdown selection changes.
 * @param {() => void} [props.onInterrogate] - Called when "Interrogate" is clicked.
 * @param {() => void} [props.onOpenTrade] - Called when "Trade Request" is clicked.
 */
function InterrogationPanel({
  subjectOptions,
  selectedSubjectId,
  onSelectSubject,
  onInterrogate = () => {},
  onOpenTrade = () => {},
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

        <Button variant="outline-green" icon={<RefreshIcon />} fullWidth onClick={onOpenTrade}>
          Trade Request
        </Button>
      </div>
    </Panel>
  );
}

export default InterrogationPanel;
