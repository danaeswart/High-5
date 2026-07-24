import "./InterrogationPanel.css";
import { Panel, SelectField, Button } from "../../common";
import { InfoIcon, RefreshIcon } from "../../../assets/icons";

function InterrogationPanel({
  subjectOptions,
  selectedSubjectId,
  onSelectSubject,
  onInterrogate = () => {},
  onOpenTrade = () => {},
  onDrawCard = () => {}, // ADD THIS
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

        {/* ADD THIS */}
        <Button variant="solid-orange" icon={<RefreshIcon />} fullWidth onClick={onDrawCard}>
          Draw a Card
        </Button>
      </div>
    </Panel>
  );
}

export default InterrogationPanel;