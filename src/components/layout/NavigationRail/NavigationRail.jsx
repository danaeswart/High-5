import "./NavigationRail.css";
import NavItem from "./NavItem.jsx";
import { HomeIcon, UserIcon, BookIcon, SettingsIcon, TrophyIcon } from "../../../assets/icons";
import logo from "../../../assets/images/logo.jpeg";
/**
 * NavigationRail
 * Thin vertical navigation strip anchored to the far left edge of the
 * application shell. Displays the brand mark, primary destinations, and
 * a settings shortcut pinned to the bottom.
 *
 * @param {object} props
 * @param {string} [props.activeSection="dashboard"] - Key of the active nav destination.
 * @param {(section: string) => void} [props.onNavigate] - Callback fired with the destination key when a nav item is clicked.
 */
function NavigationRail({ activeSection = "dashboard", onNavigate = () => {} }) {
  const destinations = [
    { key: "dashboard", label: "Dashboard", icon: <HomeIcon /> },
    // { key: "subjects", label: "Subjects", icon: <UserIcon /> },
    { key: "rules", label: "Rules", icon: <BookIcon /> },
    { key: "leaderboard", label: "Leaderboard", icon: <TrophyIcon /> },
  ];

  return (
    <nav className="navigation-rail" aria-label="Primary">
      <div className="navigation-rail__brand" aria-label="High-5 logo">
        <img src={logo} alt="High-5 logo" className="navigation-rail__logo" />
      </div>

      <div className="navigation-rail__items">
        {destinations.map((destination) => (
          <NavItem
            key={destination.key}
            icon={destination.icon}
            label={destination.label}
            isActive={activeSection === destination.key}
            onClick={() => onNavigate(destination.key)}
          />
        ))}
      </div>

      <div className="navigation-rail__footer">
        <NavItem
          icon={<SettingsIcon />}
          label="Settings"
          isActive={activeSection === "settings"}
          onClick={() => onNavigate("settings")}
        />
      </div>
    </nav>
  );
}

export default NavigationRail;
