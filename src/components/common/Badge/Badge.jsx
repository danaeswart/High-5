import "./Badge.css";

/**
 * Badge
 * Small pill-shaped label used for statuses and short tags such as
 * "SYSTEM NOMINAL" or a subject's tier ("TIER 2").
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - Badge label content.
 * @param {"success"|"neutral"|"warning"} [props.tone="neutral"] - Color scheme.
 * @param {boolean} [props.showDot=false] - Whether to render a leading status dot.
 * @param {string} [props.className] - Additional class names.
 */
function Badge({ children, tone = "neutral", showDot = false, className = "" }) {
  return (
    <span className={`badge badge--${tone} ${className}`.trim()}>
      {showDot && <span className="badge__dot" aria-hidden="true" />}
      <span className="badge__label">{children}</span>
    </span>
  );
}

export default Badge;
