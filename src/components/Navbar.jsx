import { NavLink } from 'react-router-dom'

function Navbar({ unit, onUnitChange }) {
  return (
    <header className="navbar">
      <NavLink className="brand" to="/" aria-label="Daylight Weather home">
        <span className="brand-mark" aria-hidden="true">☀</span>
        <span>daylight<span className="brand-period">.</span></span>
      </NavLink>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end>Weather</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <div className="unit-switch" aria-label="Temperature unit">
        <button
          type="button"
          className={unit === 'celsius' ? 'active' : ''}
          aria-pressed={unit === 'celsius'}
          onClick={() => onUnitChange('celsius')}
        >°C</button>
        <button
          type="button"
          className={unit === 'fahrenheit' ? 'active' : ''}
          aria-pressed={unit === 'fahrenheit'}
          onClick={() => onUnitChange('fahrenheit')}
        >°F</button>
      </div>
    </header>
  )
}

export default Navbar
