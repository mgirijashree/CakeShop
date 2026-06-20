import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navStyle = ({ isActive }) =>
    `
      transition
      duration-300
      hover:text-[#EE3D75]
      ${
        isActive
          ? "text-[#EE3D75] border-b-2 border-[#EE3D75]"
          : "text-gray-800"
      }
    `;

  return (
    <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4">

        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-2 text-[#EE3D75] font-bold"
          >
            <span className="text-xl">🍰</span>

            <span className="text-lg sm:text-2xl">
              Sweet Delights
            </span>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 font-semibold">

            <NavLink to="/" className={navStyle}>
              Home
            </NavLink>

            <NavLink to="/cake" className={navStyle}>
              Cake
            </NavLink>

            <NavLink to="/pastries" className={navStyle}>
              Pastries
            </NavLink>

            <NavLink to="/about" className={navStyle}>
              About
            </NavLink>

            <NavLink to="/cart" className={navStyle}>
              🛒 Add Cart
            </NavLink>

          </div>

          {/* Hamburger */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden flex flex-col gap-4 pb-4">

            <NavLink
              to="/"
              className={navStyle}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>

            <NavLink
              to="/cake"
              className={navStyle}
              onClick={() => setMenuOpen(false)}
            >
              Cake
            </NavLink>

            <NavLink
              to="/pastries"
              className={navStyle}
              onClick={() => setMenuOpen(false)}
            >
              Pastries
            </NavLink>

            <NavLink
              to="/about"
              className={navStyle}
              onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>

            <NavLink
              to="/cart"
              className={navStyle}
              onClick={() => setMenuOpen(false)}
            >
              🛒 Add Cart
            </NavLink>

          </div>
        )}

      </nav>
    </header>
  );
}

export default Navbar;