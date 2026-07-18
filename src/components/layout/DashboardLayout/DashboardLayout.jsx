import "./DashboardLayout.css";
import NavigationRail from "../NavigationRail";

/**
 * DashboardLayout
 * Top-level application shell that arranges the navigation rail, primary
 * content area, and control sidebar into the three-column layout shared by
 * every screen in the app.
 *
 * @param {object} props
 * @param {React.ReactNode} props.mainContent - Center column content.
 * @param {React.ReactNode} props.sidebarContent - Right-hand control sidebar content.
 * @param {string} [props.activeSection="dashboard"] - Currently active nav destination.
 * @param {(section: string) => void} [props.onNavigate] - Nav item click handler.
 */
function DashboardLayout({ mainContent, sidebarContent, activeSection = "dashboard", onNavigate }) {
  return (
    <div className="dashboard-layout">
      <NavigationRail activeSection={activeSection} onNavigate={onNavigate} />
      <main className="dashboard-layout__main">{mainContent}</main>
      <aside className="dashboard-layout__sidebar" aria-label="Mission controls">
        {sidebarContent}
      </aside>
    </div>
  );
}

export default DashboardLayout;
