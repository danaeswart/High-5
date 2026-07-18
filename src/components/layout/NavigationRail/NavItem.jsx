import "./NavItem.css";

/**
 * NavItem
 * Single icon button used inside the NavigationRail. Highlights itself
 * when it represents the currently active section.
 *
 * @param {object} props
 * @param {React.ReactNode} props.icon - Icon element to display.
 * @param {string} props.label - Accessible label describing the destination.
 * @param {boolean} [props.isActive=false] - Whether this is the current page.
 * @param {() => void} [props.onClick] - Click handler.
 */
function NavItem({ icon, label, isActive = false, onClick }) {
  return (
    <button
      type="button"
      className={`nav-item ${isActive ? "nav-item--active" : ""}`.trim()}
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
      title={label}
      onClick={onClick}
    >
      {icon}
    </button>
  );
}

export default NavItem;
