import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-blue text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src="/Logo02.jpg" 
                alt="Ascend Root Solutions" 
                className="w-32 h-24 object-contain"
              />
            </div>
            <p className="text-blue-100 mb-4 max-w-md">
              Rooted in Trust. Rising with Technology. We provide comprehensive cybersecurity and technology solutions for individuals and businesses.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors duration-200">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-blue-200 hover:text-white transition-colors duration-200">Home</a></li>
              <li><a href="/about" className="text-blue-200 hover:text-white transition-colors duration-200">About Us</a></li>
              <li><a href="https://ebook.ascendroot.com/" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors duration-200">E-Book</a></li>
              <li><a href="/faq" className="text-blue-200 hover:text-white transition-colors duration-200">FAQ</a></li>
              <li><a href="/contact" className="text-blue-200 hover:text-white transition-colors duration-200">Contact Us</a></li>
              <li><a href="/career" className="text-blue-200 hover:text-white transition-colors duration-200">Career</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="/services/personal-cyber-security" className="text-blue-200 hover:text-white transition-colors duration-200">Personal Cyber Security</a></li>
              <li><a href="/services/startup-tech-development" className="text-blue-200 hover:text-white transition-colors duration-200">Startup Tech Development</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-security-green" />
                <a href="mailto:support@ascendroot.com" className="text-blue-200 hover:text-white transition-colors duration-200">
                  support@ascendroot.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-security-green" />
                <a href="tel:+917851801381" className="text-blue-200 hover:text-white transition-colors duration-200">
                  +91 78518 01381
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-security-green mt-1" />
                <span className="text-blue-200">
                  FIRST FLOOR, BEHIND MAYO COLLEGE, MEYOLINK ROAD, DHOLA BHATA AJMER – 305001
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 text-security-green mt-1" />
                <span className="text-blue-200">
                  Mon – Sat: 9 am – 7 pm | Sunday: CLOSED
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-800 mt-8 pt-8 text-center">
          <p className="text-blue-200">
            © 2026 Ascend Root Solutions. All rights reserved. | 
            <a href="/privacy-policy" className="hover:text-white transition-colors duration-200 ml-1">Privacy Policy</a> | 
            <a href="/terms-of-service" className="hover:text-white transition-colors duration-200 ml-1">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
