import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import "./Navbar.css";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "var(--accent)" : "var(--text-soft)",
    fontWeight: isActive ? 600 : 500,
  });

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <i className="fas fa-cubes"></i> Syroster
        </Link>
        <button
          className={`menu-toggle ${menuOpen ? "is-active" : ""}`}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          aria-controls="nav-links"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <NavLink to="/" style={linkStyle} end onClick={closeMenu}>
            Beranda
          </NavLink>
          <NavLink to="/produk" style={linkStyle} onClick={closeMenu}>
            Produk
          </NavLink>
          <NavLink to="/kontak" style={linkStyle} onClick={closeMenu}>
            Kontak
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
