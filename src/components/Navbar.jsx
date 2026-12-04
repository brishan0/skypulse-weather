import { NavLink } from 'react-router-dom';

export default function Navbar({ unit, setUnit, theme, setTheme }) {
  return (
    <header className="navbar">
      <div className="nav-brand">SkyPulse Weather</div>

      <nav className="nav-links" aria-label="Main Navigation">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
          About
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
          Contact
        </NavLink>
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          className="toggle-btn"
          onClick={() => setUnit(unit === 'celsius' ? 'fahrenheit' : 'celsius')}
        >
          Unit: °{unit === 'celsius' ? 'C' : 'F'}
        </button>
        <button
          type="button"
          className="toggle-btn"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </header>
  );
}