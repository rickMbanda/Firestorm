import React from 'react';
import './Navbar.css';
import logo from '../whitlog.png';

const Navbar: React.FC = () => (
  <nav className="navbar">
    <div className="navbar-logo">
      <img src={logo} alt="Logo" />
    </div>
    <ul className="navbar-links">
      <li>Home</li>
      <li>About</li>
      <li>Jobs</li>
      <li>Contact</li>
      <li>Register</li>
      <li>Login</li>
    </ul>
  </nav>
);

export default Navbar;