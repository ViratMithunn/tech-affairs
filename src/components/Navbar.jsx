import "./Navbar.css";
import { IoMoonOutline } from "react-icons/io5";
import { useState } from "react";

function Navbar() {
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    document.body.classList.toggle("light-mode");
    setDarkMode(!darkMode);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        TechFest <span>2026</span>
      </div>

      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#schedule">Schedule</a>
        </li>
        <li>
          <a href="#register">Register</a>
        </li>
      </ul>

      <button className="theme-btn" onClick={toggleTheme}>
        <IoMoonOutline />
      </button>
    </nav>
  );
}

export default Navbar;
