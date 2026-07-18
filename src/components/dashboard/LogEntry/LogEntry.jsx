import "./LogEntry.css";

const VARIANT_SYMBOL = {
  alert: "!",
  reward: "+",
  success: "\u2713",
  progress: "\u2191",
};

/**
 * LogEntry
 * Single row within the System Log feed, showing a status glyph, the log
 * message, and the time it occurred.
 *
 * @param {object} props
 * @param {string} props.message - Log message text.
 * @param {string} props.timestamp - Formatted time string, e.g. "10:52:59".
 * @param {"alert"|"reward"|"success"|"progress"} [props.variant="progress"] - Determines the glyph/color of the leading icon.
 */
function LogEntry({ message, timestamp, variant = "progress" }) {
  return (
    <li className="log-entry">
      <span className={`log-entry__icon log-entry__icon--${variant}`} aria-hidden="true">
        {VARIANT_SYMBOL[variant]}
      </span>
      <span className="log-entry__message">{message}</span>
      <span className="log-entry__timestamp">{timestamp}</span>
    </li>
  );
}

export default LogEntry;
