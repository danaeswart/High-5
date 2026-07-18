import "./StatItem.css";

/**
 * StatItem
 * Label/value pair used for the summary stats in the Mission Status panel
 * (e.g. "LEADING SUBJECT" -> "LAUDETTE").
 *
 * @param {object} props
 * @param {string} props.label - Uppercase stat label.
 * @param {React.ReactNode} props.value - Stat value, can include an icon.
 * @param {React.ReactNode} [props.icon] - Optional icon rendered before the value.
 * @param {string} [props.className] - Additional class names.
 */
function StatItem({ label, value, icon, className = "" }) {
  return (
    <div className={`stat-item ${className}`.trim()}>
      <span className="stat-item__label text-label">{label}</span>
      <span className="stat-item__value">
        {icon && <span className="stat-item__icon">{icon}</span>}
        {value}
      </span>
    </div>
  );
}

export default StatItem;
