import "./MissionStatusPanel.css";
import { Badge, StatItem, Panel } from "../../common";
import { CowIcon } from "../../../assets/icons";
import AlienAvatar from "../AlienAvatar";

/**
 * MissionStatusPanel
 * Hero panel at the top of the dashboard summarizing the current game
 * phase, the leading alien character artwork, and the top-line mission
 * stats (leading subject, active herd size, average clearance).
 *
 * @param {object} props
 * @param {string} props.statusLabel - Short status pill text, e.g. "System Nominal".
 * @param {string} props.phaseLabel - Current phase name, e.g. "Active".
 * @param {string} props.phaseDescription - Supporting sentence describing the phase.
 * @param {string} props.leadingSubjectName - Name of the subject currently in the lead.
 * @param {number} props.activeHerdCount - Total cows currently in play.
 * @param {string} props.avgClearanceLabel - Average clearance value, e.g. "10.0 TKN".
 * @param {string} [props.alienImageSrc] - Optional image source for the alien avatar.
 */
function MissionStatusPanel({
  statusLabel,
  phaseLabel,
  phaseDescription,
  leadingSubjectName,
  activeHerdCount,
  avgClearanceLabel,
  alienImageSrc,
}) {
  return (
    <Panel surface="raised" className="mission-status-panel">
      <div className="mission-status-panel__top-row">
        <Badge tone="success" showDot>
          {statusLabel}
        </Badge>

        <div className="mission-status-panel__stats">
          <StatItem label="Leading Subject" value={leadingSubjectName} />
          <StatItem
            label="Active Herd"
            value={`${activeHerdCount} Cows`}
            icon={<CowIcon />}
          />
          <StatItem label="Avg Clearance" value={avgClearanceLabel} />
        </div>
      </div>

      <div className="mission-status-panel__hero">
        <AlienAvatar imageSrc={alienImageSrc} altText="Mothership broker alien avatar" />

        <div className="mission-status-panel__phase">
          <p className="mission-status-panel__phase-label text-label">Phase:</p>
          <h1 className="mission-status-panel__phase-value">{phaseLabel}</h1>
          <p className="mission-status-panel__phase-description">{phaseDescription}</p>
        </div>
      </div>
    </Panel>
  );
}

export default MissionStatusPanel;
