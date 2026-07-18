import "./IconButton.css";

/**
 * IconButton
 * Compact square button that renders a single icon, used for secondary
 * actions like the reset/refresh control beside "Resume".
 *
 * @param {object} props
 * @param {React.ReactNode} props.icon - Icon element to render.
 * @param {string} props.label - Accessible label describing the action.
 * @param {() => void} [props.onClick] - Click handler.
 * @param {string} [props.className] - Additional class names.
 */
function IconButton({ icon, label, onClick, className = "" }) {
  return (
    <button
      type="button"
      className={`icon-button ${className}`.trim()}
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      {icon}
    </button>
  );
}

export default IconButton;
