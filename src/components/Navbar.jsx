import { NavLink } from 'react-router-dom';
import navigationItems from '../utils/navigation';

function Navbar() {
  return (
    <header className="site-navbar glass-panel">
      <nav aria-label="Primary navigation" className="nav-links">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
