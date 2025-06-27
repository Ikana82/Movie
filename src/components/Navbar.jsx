import React, { useState, useRef, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faCaretDown,
} from "@fortawesome/free-solid-svg-icons";

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between transition-colors duration-300 ${
        scrolled
          ? "bg-black shadow"
          : "bg-gradient-to-b from-black/90 to-transparent"
      }`}
    >
      {/* Left Section */}
      <div className="flex items-center space-x-6 mx-7">
        <Link to="/">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix Logo"
            className="h-6 hover:opacity-80 transition"
          />
        </Link>

        <ul className="hidden md:flex items-center space-x-6 text-sm text-white">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-white hover:text-gray-300"
                  : "text-white hover:text-gray-300"
              }
            >
              Beranda
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/AcaraTV"
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-white hover:text-gray-300"
                  : "text-white hover:text-gray-300"
              }
            >
              Acara TV
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/Film"
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-white hover:text-gray-300"
                  : "text-white hover:text-gray-300"
              }
            >
              Film
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/DaftarSaya"
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-white hover:text-gray-300"
                  : "text-white hover:text-gray-300"
              }
            >
              Daftar Saya
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4 text-white relative mx-7">
        <Link to="/search">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="w-6 h-6 hover:text-gray-300"
          />
        </Link>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex items-center gap-2 focus:outline-none"
          >
            <img
              src="https://wallpapers.com/images/hd/netflix-profile-pictures-1000-x-1000-88wkdmjrorckekha.jpg"
              alt="Profile"
              className="w-6 h-6 rounded object-cover"
            />
            <FontAwesomeIcon icon={faCaretDown} className="text-xs" />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-black border border-gray-700 rounded shadow-lg text-sm text-white z-50">
              <hr className="border-gray-600" />
              <Link
                to="/nav"
                className="flex flex-col items-center gap-2 px-4 py-2 hover:bg-gray-800 text-center"
              >
                Keluar
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
