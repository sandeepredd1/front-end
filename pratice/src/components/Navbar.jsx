import React from "react";

export default function Navbar({ menuOpen, setMenuOpen }) {
  return (
    <nav className="bg-green-600 p-4 flex justify-between items-center shadow-md">
      <h1 className="text-white font-bold text-xl">MYPAGE</h1>

      {/* Hamburger Icon */}
      <button
        className="text-white text-3xl md:hidden focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        &#9776;
      </button>

      
    </nav>
  );
}