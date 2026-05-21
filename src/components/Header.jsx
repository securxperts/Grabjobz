import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isAlt = location.pathname !== '/';

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Candidate', href: '/candidate' },
    { label: 'Recruiter', href: '/recruiter' },
    { label: 'About Us', href: '/about' },
    { label: 'Pricing', href: '/Pricing' },
    { label: 'Contact Us', href: '/contact' },
  ];

  return (
    <header className={`fixed  bg-white w-full z-50 border-b border-gray-100 shadow-sm font-sans ${isAlt ? 'header-alt' : 'header-default'}`}>
      <div className="max-w-[1440px] mx-auto w-full px-6 md:px-10 flex items-center h-[80px]">

        {/* Logo Section */}
        <div className="flex-shrink-0">
          <Link to="/" className="flex items-center">
            <img
              src="/Grab job Final Logo.png"
              alt="GrabJobZ Logo"
              className="h-[50px] w-auto object-contain"
            />
          </Link>
        </div>


        {/* Navigation - Matches image links */}
        <nav className="hidden lg:flex items-center ml-16 gap-8 flex-1">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              className={({ isActive }) =>
                `nav-link text-[16px] font-semibold transition-all ${isActive ? 'text-[#1877F2]' : 'text-[#2D3748]'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>


        {/* Auth Actions - Right Side */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="relative group">
            <button className="px-6 py-2.5 bg-[#1877F2] text-white text-[15px] font-semibold rounded-xl shadow-md transition-all hover:-translate-y-0.5 active:scale-95 flex items-center gap-2">
              Login
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div className="absolute right-0 top-full pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden flex flex-col">
                <a
                  href="https://futurejobs.ai/waitlist"
                  className="px-4 py-3 text-[15px] font-semibold text-gray-700 hover:bg-blue-50 hover:text-[#1877F2] transition-colors"
                >
                  Candidate Login
                </a>
                <div className="h-px bg-gray-100 w-full"></div>
                <a
                  href="https://futurejobs.ai/waitlist"
                  className="px-4 py-3 text-[15px] font-semibold text-gray-700 hover:bg-blue-50 hover:text-[#1877F2] transition-colors"
                >
                  Recruiter Login
                </a>
              </div>
            </div>
          </div>

          <a
            href="https://futurejobs.ai/waitlist"
            className="px-6 py-2.5 bg-white border-2 border-[#1877F2] text-[#1877F2] text-[15px] font-semibold rounded-xl hover:bg-blue-50 transition-all hover:-translate-y-0.5 active:scale-95"
          >
            Sign Up
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="ml-auto lg:hidden">
          <button onClick={() => setIsOpen((s) => !s)} className="p-2 text-gray-700 hover:text-[#1877F2] transition-colors">
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-6 animate-fade-in shadow-xl">
          <ul className="flex flex-col gap-5">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => `text-[17px] font-semibold ${isActive ? 'text-[#1877F2]' : 'text-gray-700'}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-4 border-t border-gray-50 space-y-4">
              <div className="space-y-3">
                <p className="text-[13px] text-gray-500 font-semibold uppercase tracking-wider px-2">Login</p>
                <a
                  href="https://futurejobs.ai/waitlist"
                  className="block w-full text-center bg-[#1877F2] text-white font-semibold py-3.5 rounded-xl transition-all active:scale-95"
                >
                  Candidate Login
                </a>
                <a 
                  href="https://futurejobs.ai/waitlist" 
                  className="block w-full text-center bg-gray-50 text-gray-700 font-semibold py-3.5 rounded-xl border border-gray-200 transition-all active:scale-95"
                >
                  Recruiter Login
                </a>
              </div>
              <a
                href="https://futurejobs.ai/waitlist"
                className="block w-full text-center border-2 border-[#1877F2] text-[#1877F2] font-semibold py-3.5 rounded-xl"
              >
                Sign Up
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};


export default Header;
