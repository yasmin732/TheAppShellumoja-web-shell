import { NavLink, Outlet } from "react-router-dom";
import { filterEnabledModules, platformModules } from "../modules";

// Enable a future module by setting its feature flag to true.
// Example: { events: true }
const featureFlags: Record<string, boolean> = {};

export function AppShell() {
  const enabledModules = filterEnabledModules(platformModules, featureFlags);

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <NavLink className="brand" to="/communities" aria-label="Umoja Community home">
            Umoja <span>Community</span>
          </NavLink>

          <nav className="main-nav" aria-label="Main navigation">
            <NavLink
              to="/communities"
              end
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              Communities
            </NavLink>

            {enabledModules.map((module) => (
              <NavLink
                key={module.id}
                to={module.path}
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              >
                {module.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="page-container">
        <Outlet />
      </main>

      <footer className="site-footer">Umoja Community Platform</footer>
    </div>
  );
}
