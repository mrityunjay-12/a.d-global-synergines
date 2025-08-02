import { useState, useEffect } from "react";
import { FiHeart, FiSearch, FiMenu, FiX } from "react-icons/fi";
import logo from "../../../assets/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full flex items-center justify-between px-6 md:px-12 py-4 z-20 text-white transition-all duration-300
      ${
        isScrolled ? "bg-black/40 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      {/* LEFT (Desktop Menu) */}
      <nav className="hidden md:flex space-x-8 text-sm font-medium flex-1 justify-start">
        <a href="#" className="hover:underline">
          ABOUT
        </a>
        <a href="#" className="hover:underline">
          COMMUNITIES
        </a>
        <a href="#" className="hover:underline">
          PROPERTIES
        </a>
      </nav>

      {/* MOBILE MENU ICON */}
      <div className="md:hidden flex items-center">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* CENTER LOGO */}
      <div className="flex-1 flex justify-center">
        <img
          src={logo}
          alt="SOBHA REALTY Logo"
          className="h-10 md:h-12 object-contain"
        />
      </div>

      {/* RIGHT MENU + ICONS */}
      <div className="hidden md:flex flex-1 justify-end items-center space-x-8 text-sm font-medium">
        <a href="#" className="hover:underline">
          MEDIA CENTER
        </a>
        <a href="#" className="hover:underline">
          CAREERS
        </a>
        <a href="#" className="hover:underline">
          CONTACT US
        </a>
        <FiHeart className="cursor-pointer text-lg hover:text-gray-300 transition" />
        <FiSearch className="cursor-pointer text-lg hover:text-gray-300 transition" />
      </div>

      {/* MOBILE ICONS */}
      <div className="md:hidden flex items-center space-x-3">
        <FiHeart className="cursor-pointer text-lg hover:text-gray-300 transition" />
        <FiSearch className="cursor-pointer text-lg hover:text-gray-300 transition" />
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {menuOpen && (
        <div
          className="absolute top-16 left-0 w-full bg-black/70 backdrop-blur-md text-white 
          flex flex-col items-center py-4 space-y-4 md:hidden"
        >
          {[
            "ABOUT",
            "COMMUNITIES",
            "PROPERTIES",
            "MEDIA CENTER",
            "CAREERS",
            "CONTACT US",
          ].map((item) => (
            <a
              key={item}
              href="#"
              className="hover:underline"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
