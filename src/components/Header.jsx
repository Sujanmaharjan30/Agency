import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { MdMenu, MdClose } from "react-icons/md";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const links = [
    { id: 1, name: "Home", to: "/" },
    { id: 2, name: "Services", to: "/services" },
    { id: 3, name: "About us", to: "/about-us" },
    { id: 4, name: "Portfolio", to: "/portfolio" },
  ];

  return (
    <div className="max-w-[1459px] w-full h-[138px] flex items-center justify-center gap-[10px] mx-auto px-4">
      {/* Main Wrapper */}
      <div className="w-full max-w-[1299px] h-[54px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <img
            src="/images/Logo.png"
            alt="Logo"
            className="w-[168px] h-[41px]"
          />
        </Link>

        {/* Desktop Navigation Menu */}
        <div className="hidden md:flex w-[400px] h-[29px] items-center justify-center">
          <ul className="flex gap-[40px] list-none">
            {links.map((link) => (
              <li key={link.id}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `transition ${
                      isActive ? "text-[#0099FF]" : "hover:text-[#0099FF]"
                    }`
                  }
                >
                  <div className="flex items-center">{link.name}</div>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop Contact Button */}
        <div className="hidden md:flex justify-center items-center w-[200px] h-[54px]">
          <Link to="/contact">
            <button className="bg-[#0099FF] text-white px-[24px] py-[12px] w-[200px] h-[54px] leading-[30px] font-medium text-[18px] rounded-lg hover:bg-[#007acc] transition">
              Contact
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#0099FF] text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-[138px] left-0 right-0 bg-white shadow-md p-4 space-y-3 z-50">
          {links.map((link) => (
            <Link
              key={link.id}
              to={link.to}
              className="block text-[#5c3a1e] font-semibold border-b border-gray-200 pb-2 hover:text-[#0099FF] transition"
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            <button className="w-full bg-[#0099FF] text-white px-4 py-2 rounded-lg hover:bg-[#007acc] transition mt-4">
              Contact
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Header;
