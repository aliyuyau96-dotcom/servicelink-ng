import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "../styles/Navigation.css";

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <h1>ServiceLink NG</h1>
        </div>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={`nav-menu ${isOpen ? "active" : ""}`}>
          <li className="nav-item">
            <a href="#home" className="nav-link">
              Home
            </a>
          </li>
          <li className="nav-item">
            <a href="#categories" className="nav-link">
              Categories
            </a>
          </li>
          <li className="nav-item">
            <a href="#businesses" className="nav-link">
              Businesses
            </a>
          </li>
          <li className="nav-item">
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </li>
          <li className="nav-item">
            <button className="nav-button">Sign In</button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
