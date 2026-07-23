import "./DashboardLayout.css";
import NavigationRail from "../NavigationRail";

function DashboardLayout({ mainContent, sidebarContent, activeSection = "dashboard", onNavigate }) {
  return (
    <div className="dashboard-layout">
      <NavigationRail activeSection={activeSection} onNavigate={onNavigate} />
      <main className="dashboard-layout__main">{mainContent}</main>
      {sidebarContent && (
        <aside className="dashboard-layout__sidebar" aria-label="Mission controls">
          {sidebarContent}
        </aside>
      )}
    </div>
  );
}

export default DashboardLayout;