import { Activity, Home } from "lucide-react";
import { NavLink } from "react-router-dom";

export function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand" aria-label="Runner Generator home">
        <span className="brand-mark">
          <Activity size={18} />
        </span>
        <span>Runner Generator</span>
      </NavLink>

      <nav className="nav-links" aria-label="Primary navigation">
        <NavLink to="/" className="nav-link">
          <Home size={16} />
          Home
        </NavLink>
        <NavLink to="/long-video" className="nav-link">
          Long Video
        </NavLink>
      </nav>
    </header>
  );
}

