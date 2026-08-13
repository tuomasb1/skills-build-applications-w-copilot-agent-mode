import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';
import { getApiBaseUrl } from './utils/api';
import './App.css';

const navItems = [
  { to: '/users', label: 'Users' },
  { to: '/activities', label: 'Activities' },
  { to: '/teams', label: 'Teams' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/workouts', label: 'Workouts' },
];

function App() {
  const apiBaseUrl = getApiBaseUrl();
  const hasCodespaceName = Boolean(import.meta.env.VITE_CODESPACE_NAME?.trim());

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="title-row">
          <img src="/octofitapp-small.png" width="52" height="52" alt="Octofit logo" />
          <div>
            <h1 className="mb-1">Octofit Tracker</h1>
            <p className="mb-0 subtitle">React 19 presentation tier for the Octofit multi-tier app.</p>
          </div>
        </div>

        <p className="endpoint-chip mb-2">API base: {apiBaseUrl}</p>

        {!hasCodespaceName && (
          <div className="alert alert-warning py-2 px-3 mb-0" role="alert">
            VITE_CODESPACE_NAME is not set. Using localhost fallback for API requests.
          </div>
        )}
      </header>

      <nav className="nav-row" aria-label="Primary">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <main className="content-wrap">
        <Routes>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<Users />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
