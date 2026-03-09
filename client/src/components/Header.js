import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleServicesDropdown = () => {
    setIsServicesDropdownOpen(!isServicesDropdownOpen);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <img 
              src="/Logo02.jpg" 
              alt="Ascend Root Solutions" 
              className="w-32 h-24 object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className={`${isScrolled ? 'text-gray-700 hover:text-dark-blue' : 'text-white hover:text-blue-200'} transition-colors duration-200`}>
              Home
            </a>
            <a href="/about" className={`${isScrolled ? 'text-gray-700 hover:text-dark-blue' : 'text-white hover:text-blue-200'} transition-colors duration-200`}>
              About Us
            </a>
            
            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={toggleServicesDropdown}
                className={`flex items-center space-x-1 ${isScrolled ? 'text-gray-700 hover:text-dark-blue' : 'text-white hover:text-blue-200'} transition-colors duration-200`}
              >
                <span>Services</span>
              </button>
              
              {isServicesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl py-2">
                  <a
                    href="/services/personal-cyber-security"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-dark-blue transition-colors duration-200"
                  >
                    <div className="font-semibold">Personal Cyber Security</div>
                    <div className="text-sm text-gray-500">Protect your digital life</div>
                  </a>
                  <a
                    href="/services/startup-tech-development"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-dark-blue transition-colors duration-200"
                  >
                    <div className="font-semibold">Startup Tech Development</div>
                    <div className="text-sm text-gray-500">Build your digital presence</div>
                  </a>
                </div>
              )}
            </div>

            <a href="https://ebook.ascendroot.com/" target="_blank" rel="noopener noreferrer" className={`${isScrolled ? 'text-gray-700 hover:text-dark-blue' : 'text-white hover:text-blue-200'} transition-colors duration-200`}>
              E-Book
            </a>
            <a href="/contact" className="bg-security-green text-white px-6 py-2 rounded-full hover:bg-green-600 transition-colors duration-200">
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className={`md:hidden ${isScrolled ? 'text-gray-700' : 'text-white'}`}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-white rounded-lg shadow-xl p-4">
            <a href="/" className="block py-2 text-gray-700 hover:text-dark-blue transition-colors duration-200">
              Home
            </a>
            <a href="/about" className="block py-2 text-gray-700 hover:text-dark-blue transition-colors duration-200">
              About Us
            </a>
            <div className="py-2">
              <div className="font-semibold text-gray-700 mb-2">Services</div>
              <a href="/services/personal-cyber-security" className="block pl-4 py-1 text-sm text-gray-600 hover:text-dark-blue transition-colors duration-200">
                Personal Cyber Security
              </a>
              <a href="/services/startup-tech-development" className="block pl-4 py-1 text-sm text-gray-600 hover:text-dark-blue transition-colors duration-200">
                Startup Tech Development
              </a>
              <a href="https://ebook.ascendroot.com/" target="_blank" rel="noopener noreferrer" className="block pl-4 py-1 text-sm text-gray-600 hover:text-dark-blue transition-colors duration-200">
                E-Book
              </a>
            </div>
            <a
              href="/contact"
              className="block py-2 bg-security-green text-white px-4 py-2 rounded-full hover:bg-green-600 transition-colors duration-200 text-center"
            >
              Contact Us
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
