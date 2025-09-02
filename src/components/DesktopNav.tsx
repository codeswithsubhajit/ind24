import React from 'react';
import { NavLink } from 'react-router-dom';
import { navLinks } from '../data/navLinks';

const DesktopNav: React.FC = () => (
  <nav className="main-menu d-none d-lg-inline-block">
    <ul>
      {navLinks.map((link) => (
        <li className="nav-item" key={link.path}>
          <NavLink
            to={link.path}
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            {link.label}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);

export default DesktopNav;
