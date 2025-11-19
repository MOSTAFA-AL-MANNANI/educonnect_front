import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#113566] shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <div className="w-15 h-15 bg-white rounded-full flex items-center justify-center mr-3">
                <img src="edu.png" alt="EduConnect Logo" />
              </div>
              <span className="text-white font-bold text-xl">Edu <span className="text-[#4aa1a4]">Connect</span></span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-white hover:text-[#4aa1a4] transition duration-300 font-medium"
            >
              Accueil
            </Link>
            <Link 
              to="/about" 
              className="text-white hover:text-[#4aa1a4] transition duration-300 font-medium"
            >
              À Propos
            </Link>
            <Link 
              to="/services" 
              className="text-white hover:text-[#4aa1a4] transition duration-300 font-medium"
            >
              Services
            </Link>
            <Link 
              to="/contact" 
              className="text-white hover:text-[#4aa1a4] transition duration-300 font-medium"
            >
              Contact
            </Link>
            <Link to="/login" className="bg-[#4aa1a4] text-white px-6 py-2 rounded-lg hover:bg-cyan-600 transition duration-300 transform hover:scale-105 font-medium">
              Connexion
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[#4aa1a4] focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-[#113566] border-t border-[#4aa1a4]">
              <Link 
                to="/" 
                className="text-white hover:text-[#4aa1a4] block px-3 py-2 transition duration-300"
                onClick={() => setIsOpen(false)}
              >
                Accueil
              </Link>
              <Link 
                to="/about" 
                className="text-white hover:text-[#4aa1a4] block px-3 py-2 transition duration-300"
                onClick={() => setIsOpen(false)}
              >
                À Propos
              </Link>
              <Link 
                to="/services" 
                className="text-white hover:text-[#4aa1a4] block px-3 py-2 transition duration-300"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link 
                to="/contact" 
                className="text-white hover:text-[#4aa1a4] block px-3 py-2 transition duration-300"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <button className="w-full bg-[#4aa1a4] text-white px-6 py-2 rounded-lg hover:bg-cyan-600 transition duration-300 mt-2">
                Connexion
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;