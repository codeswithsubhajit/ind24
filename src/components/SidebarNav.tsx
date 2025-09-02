import React from 'react';
import { NavLink } from 'react-router-dom';
import { navLinks } from '../data/navLinks';

const SidebarNav: React.FC = () => (
  <ul className="navbar-nav navbar-nav-style-03">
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
);

export default SidebarNav;
