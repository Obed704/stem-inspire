import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = ({ bg }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", link: "/" },
    { name: "Our Project", link: "/ourProjects" },
    { name: "Donate", link: "/donate" },
    { name: "Champions", link: "/champions" },
    // { name: "Get Involved", link: "/get-involved" },
    { name: "Resources", link: "/resources" },
    { name: "FTC", link: "/ftc" },
    { name: "About", link: "/about" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full flex justify-between items-center px-8 py-3 z-50 transition-all duration-300 ${
        scrolled || bg
          ? "bg-black/50 bg-opacity-70 backdrop-blur-md px-12"
          : "transparent"
      }`}
    >
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold text-blue-500 flex items-center gap-1 transition-transform duration-300 hover:scale-105"
      >
        <span>STEM</span>
        <span className="text-yellow-400">Inspires</span>
      </Link>

      {/* Desktop Links (only from lg and up) */}
      <div className="hidden lg:flex gap-6 items-center text-white">
        {navLinks.map(({ name, link }) => (
          <Link
            key={name}
            to={link}
            className="relative group text-white transition-colors duration-300 hover:text-yellow-400 pb-2"
          >
            {name}
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        ))}
      </div>

      {/* Hamburger Menu (below lg) */}
      <div
        className="lg:hidden flex flex-col gap-1 cursor-pointer z-50"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="w-6 h-0.5 bg-white transition-all duration-300"></span>
        <span className="w-6 h-0.5 bg-white transition-all duration-300"></span>
        <span className="w-6 h-0.5 bg-white transition-all duration-300"></span>
      </div>

      {/* Mobile/Tablet Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-95 flex flex-col items-center justify-center gap-8 text-white text-2xl lg:hidden transform transition-transform duration-300 ${
          menuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {navLinks.map(({ name, link }) => (
          <Link
            key={name}
            to={link}
            className="relative group hover:text-yellow-400 transition"
            onClick={() => setMenuOpen(false)}
          >
            {name}
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
