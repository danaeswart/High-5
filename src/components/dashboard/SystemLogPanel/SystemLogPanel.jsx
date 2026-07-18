import "./SystemLogPanel.css";
import { Panel } from "../../common";
import LogEntry from "../LogEntry";

/**
 * SystemLogPanel
 * Chronological feed of recent game events (cards drawn, cows collected,
 * interrogation results, tier changes, etc.).
 *
 * @param {object} props
 * @param {Array<{ id: string, message: string, timestamp: string, variant?: "alert"|"reward"|"success"|"progress" }>} props.entries - Log entries, most recent first.
 */
function SystemLogPanel({ entries }) {
  return (
    <Panel title="System Log">
      <ul className="system-log-panel__list">
        {entries.map((entry) => (
          <LogEntry
            key={entry.id}
            message={entry.message}
            timestamp={entry.timestamp}
            variant={entry.variant}
          />
        ))}
      </ul>
    </Panel>
  );
}

export default SystemLogPanel;
