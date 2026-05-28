import React, { useState } from 'react';
import {
  Menu,
  X,
  Home,
  User,
  Code,
  Briefcase,
  Palette,
  Mail,
} from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'services', label: 'Services', icon: Code },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Palette },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
/*bg-gray-900/90 backdrop-blur-md*/
  return (
    <nav className="sticky top-0 pt-4 z-50 bg-transparent shadow-sm transition-shadow duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <button
            onClick={() => setCurrentPage('home')}
            className="text-xl font-semibold text-white bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent hover:opacity-90 transition"
          >
           <img src={'/images/logo6.png'} alt="silas logo" className="h-auto max-h-12 w-auto object-contain" />
          </button>
          

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-medium transition-all duration-300 group ${
                  currentPage === item.id
                    ? 'text-white bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                }`}
              >
                <item.icon
                  size={18}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 overflow-hidden opacity-0'
          }`}
        >
          <div className="mt-2 px-2 py-3 space-y-1 bg-gray-900/95 border border-gray-800 rounded-xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 flex items-center gap-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  currentPage === item.id
                    ? 'text-white bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                }`}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;



