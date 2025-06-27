import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faBell,
  faCaretDown,
  faPencil,
  faUsers,
  faCirclePlay,
  faCircleInfo,
} from "@fortawesome/free-solid-svg-icons";
import { faCircleQuestion, faUser } from '@fortawesome/free-regular-svg-icons';
import Acara from './Acara';
import Search from "../page/Search";

function Navhome() {
  const [showMenu, setShowMenu] = useState(false);
  const dropdownRef = useRef(null);

  // Tutup dropdown saat klik di luar area dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setShowMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      {/* Navbar */}
      <div className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between transition-colors duration-300 bg-gradient-to-b from-black/90 to-transparent">
        
        {/* Left Section */}
        <div className="flex items-center space-x-6 mx-7">
          <Link to="/">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
              alt="Netflix Logo"
              className="h-6 hover:opacity-80 transition"
            />
          </Link>
          <ul className="hidden md:flex items-center space-x-6 text-sm font-medium text-white">
            <li><Link to="/"><div className="hover:text-gray-300">Beranda</div></Link></li>
            <li><a href="#" className="hover:text-gray-300">Acara TV</a></li>
            <li><a href="#" className="hover:text-gray-300">Film</a></li>
            {/* <li><a href="#" className="hover:text-gray-300">Game</a></li>
            <li><a href="#" className="hover:text-gray-300">Baru & Populer</a></li> */}
            <li><a href="#" className="hover:text-gray-300">Daftar Saya</a></li>
            {/* <li><a href="#" className="hover:text-gray-300">Telusuri menurut Bahasa</a></li> */}
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4 text-white relative mx-7">
          <Link to="/search">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="w-6 h-6 hover:text-gray-300" />
          </Link>
          
          {/* <a href="#">
            <FontAwesomeIcon icon={faBell} className="w-6 h-6 hover:text-gray-300" />
          </a> */}

          {/* Profile Dropdown */}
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
                {/* <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-800">
                  <FontAwesomeIcon icon={faPencil} className="text-xs" />
                  Kelola Profil
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-800">
                  <FontAwesomeIcon icon={faUsers} className="text-xs" />
                  Transfer Profil
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-800">
                  <FontAwesomeIcon icon={faUser} className="text-xs" />
                  Akun
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-800">
                  <FontAwesomeIcon icon={faCircleQuestion} className="text-xs" />
                  Pusat Bantuan
                </a> */}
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

      {/* Hero Section */}
      <section
        className="relative w-full min-h-screen flex items-end justify-start bg-cover bg-center"
        style={{
          backgroundImage: "url('https://image.tmdb.org/t/p/original/pQYHouPsDw32FhDLr7E3jmw0WTk.jpg')"
        }}
      >
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10"></div>

        {/* Text Content */}
        <div className="relative z-20 p-8 md:p-16 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            THE <br /> PENTHOUSE
          </h1>
          <p className="text-sm md:text-base text-gray-300 mb-6 max-w-md">
            Para penghuni apartemen termegah di Seoul...
          </p>
          <div className="flex items-center gap-4 pb-16">
            <button className="bg-white text-black font-semibold py-2 px-6 rounded flex items-center gap-2">
              <FontAwesomeIcon icon={faCirclePlay} className="text-sm" />
              Putar
            </button>
            <button className="bg-gray-600 text-white font-semibold py-2 px-6 rounded flex items-center gap-2">
              <FontAwesomeIcon icon={faCircleInfo} className="text-sm" />
              Selengkapnya
            </button>
          </div>
        </div>
      </section>

      {/* Acara Section */}
      <div className="-mt-16 relative z-30">
        <Acara />
      </div>
    </>
  );
}

export default Navhome;
