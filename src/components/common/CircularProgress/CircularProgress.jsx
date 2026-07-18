import "./CircularProgress.css";

/**
 * CircularProgress
 * Circular ring indicator used for the mothership departure countdown.
 * Renders arbitrary content (time value + sublabel) in the center.
 *
 * @param {object} props
 * @param {number} props.percentage - Ring fill percentage (0-100).
 * @param {React.ReactNode} props.children - Content rendered in the ring center.
 * @param {string} [props.className] - Additional class names.
 */
function CircularProgress({ percentage, children, className = "" }) {
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const clampedPercentage = Math.min(100, Math.max(0, percentage));
  const dashOffset = circumference * (1 - clampedPercentage / 100);

  return (
    <div className={`circular-progress ${className}`.trim()}>
      <svg viewBox="0 0 160 160" className="circular-progress__svg">
        <circle
          className="circular-progress__track"
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          strokeWidth="8"
        />
        <circle
          className="circular-progress__fill"
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </svg>
      <div className="circular-progress__content">{children}</div>
    </div>
  );
}

export default CircularProgress;
