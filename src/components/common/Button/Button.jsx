import "./Button.css";

/**
 * Button
 * Shared call-to-action button used across the dashboard (e.g. Resume,
 * Force Rumble, Interrogate, Open Vote, Reveal).
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - Button label.
 * @param {"solid-orange"|"solid-green"|"outline-green"|"solid-red"} [props.variant="outline-green"] - Visual style.
 * @param {"sm"|"md"|"lg"} [props.size="md"] - Button size.
 * @param {React.ReactNode} [props.icon] - Optional leading icon element.
 * @param {boolean} [props.fullWidth=false] - Stretch to fill parent width.
 * @param {boolean} [props.disabled=false] - Disabled state.
 * @param {() => void} [props.onClick] - Click handler.
 * @param {"button"|"submit"} [props.type="button"] - Native button type.
 * @param {string} [props.className] - Additional class names.
 */
function Button({
  children,
  variant = "outline-green",
  size = "md",
  icon,
  fullWidth = false,
  disabled = false,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      type={type}
      className={`button button--${variant} button--${size} ${
        fullWidth ? "button--full-width" : ""
      } ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && <span className="button__icon">{icon}</span>}
      <span className="button__label">{children}</span>
    </button>
  );
}

export default Button;
