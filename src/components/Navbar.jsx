import { NavLink } from 'react-router-dom'

import './Navbar.css'

const navItems = [
  { to: '/add', label: 'Add Box' },
  { to: '/boxes', label: 'View Boxes' },
]

export const Navbar = () => (
  <header className="navbar">
    <div className="navbar__brand">
      <span className="navbar__title">Shipping Box</span>
      <span className="navbar__subtitle">From India to the world</span>
    </div>
    <nav className="navbar__links">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  </header>
)

