import "./ProgressBar.css";

/**
 * ProgressBar
 * Horizontal linear progress indicator used for subject clearance
 * progress (e.g. "1 / 3" toward the next tier).
 *
 * @param {object} props
 * @param {number} props.value - Current progress value.
 * @param {number} props.max - Maximum progress value.
 * @param {string} [props.label] - Accessible label for screen readers.
 * @param {string} [props.className] - Additional class names.
 */
function ProgressBar({ value, max, label = "Progress", className = "" }) {
  const safeMax = max > 0 ? max : 1;
  const percentage = Math.min(100, Math.max(0, (value / safeMax) * 100));

  return (
    <div
      className={`progress-bar ${className}`.trim()}
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <div className="progress-bar__track">
        <div className="progress-bar__fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
