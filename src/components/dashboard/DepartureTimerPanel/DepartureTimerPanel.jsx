import "./DepartureTimerPanel.css";
import { CircularProgress, Button, IconButton } from "../../common";
import { PlayIcon, RefreshIcon } from "../../../assets/icons";

/**
 * DepartureTimerPanel
 * Circular countdown showing the time remaining until mothership
 * departure, with Resume/Pause and Stop Game controls beneath it. The
 * stop control doesn't reset the timer directly — it's meant to trigger
 * a confirmation prompt before ending the game (handled by the parent).
 *
 * @param {object} props
 * @param {string} props.timeRemainingLabel - Formatted countdown text, e.g. "30:00".
 * @param {number} props.percentageRemaining - Ring fill percentage (0-100).
 * @param {boolean} [props.isRunning=false] - Whether the countdown is currently running.
 * @param {() => void} [props.onResume] - Called when Resume/Pause is clicked.
 * @param {() => void} [props.onStopGame] - Called when the stop-game control is clicked.
 */
function DepartureTimerPanel({
  timeRemainingLabel,
  percentageRemaining,
  isRunning = false,
  onResume = () => {},
  onStopGame = () => {},
}) {
  return (
    <div className="departure-timer-panel">
      <CircularProgress percentage={percentageRemaining}>
        <span className="departure-timer-panel__time">{timeRemainingLabel}</span>
        <span className="departure-timer-panel__sublabel text-label">Departure</span>
      </CircularProgress>

      <div className="departure-timer-panel__controls">
        <Button variant="outline-green" icon={<PlayIcon />} fullWidth onClick={onResume}>
          {isRunning ? "Pause" : "Resume"}
        </Button>
        <IconButton icon={<RefreshIcon />} label="Stop game" onClick={onStopGame} />
      </div>
    </div>
  );
}

export default DepartureTimerPanel;
