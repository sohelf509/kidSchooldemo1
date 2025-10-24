import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Programmes', path: '/programmes' },
    { name: 'Admission', path: '/admission' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' }
  ];

  return (
    <nav className="bg-white shadow-lg relative overflow-hidden">
      {/* Decorative paint strokes border */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-pink-300 via-yellow-300 via-blue-300 via-green-300 to-pink-300"></div>
      
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo and School Name */}
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3 hover:opacity-80 transition-opacity">
            {/* Colorful Logo - Responsive sizes */}
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-yellow-400 to-blue-400 rounded-full opacity-80 animate-pulse"></div>
              <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 18c-3.31 0-6-2.69-6-6V8.5l6-3 6 3V14c0 3.31-2.69 6-6 6z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </div>
            </div>
            
            {/* School Name - Responsive text */}
            <div className="flex flex-col">
              <h1 className="text-base sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent leading-tight">
                Rainbow Kids School
              </h1>
              <p className="text-xs text-gray-500 font-medium tracking-wide hidden sm:block">Where Learning is Fun</p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                className="px-4 py-2 text-gray-700 font-medium rounded-lg hover:bg-gradient-to-r hover:from-pink-100 hover:to-yellow-100 hover:text-pink-600 transition-all duration-300 ease-in-out transform hover:scale-105"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-400"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gradient-to-r hover:from-pink-100 hover:to-yellow-100 hover:text-pink-600 transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Bottom decorative elements - mimicking paint strokes */}
      <div className="absolute bottom-0 left-0 right-0 h-1 flex">
        <div className="flex-1 bg-pink-300"></div>
        <div className="flex-1 bg-yellow-300"></div>
        <div className="flex-1 bg-blue-300"></div>
        <div className="flex-1 bg-green-300"></div>
        <div className="flex-1 bg-pink-300"></div>
      </div>
    </nav>
  );
};

export default Navbar;