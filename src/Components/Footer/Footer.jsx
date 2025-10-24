import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  ArrowRight,
  Send,
  Heart
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-purple-900 via-pink-800 to-blue-900 text-white overflow-hidden">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path 
            fill="white" 
            d="M0,40L48,45.3C96,51,192,61,288,56C384,51,480,29,576,24C672,19,768,29,864,34.7C960,40,1056,40,1152,34.7C1248,29,1344,19,1392,13.3L1440,8L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
        </svg>
      </div>

      {/* Decorative paint strokes - hidden on mobile for cleaner look */}
      <div className="absolute top-20 right-10 w-24 h-24 md:w-32 md:h-32 opacity-10">
        <div className="w-full h-full bg-yellow-400 rounded-full blur-xl"></div>
      </div>
      <div className="absolute bottom-20 left-10 w-32 h-32 md:w-40 md:h-40 opacity-10">
        <div className="w-full h-full bg-pink-400 rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 py-8 sm:py-12 md:py-16 lg:py-20 mt-8 sm:mt-12">
          
          {/* Column 1 - About */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center space-x-3 mb-4 sm:mb-6">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-yellow-400 to-blue-400 rounded-full opacity-80 animate-pulse"></div>
                <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 18c-3.31 0-6-2.69-6-6V8.5l6-3 6 3V14c0 3.31-2.69 6-6 6z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                  Rainbow Kids School
                </h3>
              </div>
            </div>
            <p className="text-gray-200 text-xs sm:text-sm leading-relaxed">
              Where every child shines bright! Building futures through creative learning, joyful play, and endless imagination.
            </p>
            <div className="flex space-x-3 sm:space-x-4 pt-3 sm:pt-4">
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-blue-500/50">
                <Facebook size={16} className="sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-sky-400 to-sky-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-sky-500/50">
                <Twitter size={16} className="sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-pink-500/50">
                <Instagram size={16} className="sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-red-500/50">
                <Youtube size={16} className="sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 text-yellow-300">Quick Links</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link to="/" className="text-gray-200 hover:text-yellow-300 transition-colors flex items-center gap-2 group text-sm sm:text-base">
                  <ArrowRight size={14} className="sm:w-4 sm:h-4 text-yellow-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-200 hover:text-yellow-300 transition-colors flex items-center gap-2 group text-sm sm:text-base">
                  <ArrowRight size={14} className="sm:w-4 sm:h-4 text-yellow-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/programmes" className="text-gray-200 hover:text-yellow-300 transition-colors flex items-center gap-2 group text-sm sm:text-base">
                  <ArrowRight size={14} className="sm:w-4 sm:h-4 text-yellow-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  Programmes
                </Link>
              </li>
              <li>
                <Link to="/admission" className="text-gray-200 hover:text-yellow-300 transition-colors flex items-center gap-2 group text-sm sm:text-base">
                  <ArrowRight size={14} className="sm:w-4 sm:h-4 text-yellow-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  Admission
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-200 hover:text-yellow-300 transition-colors flex items-center gap-2 group text-sm sm:text-base">
                  <ArrowRight size={14} className="sm:w-4 sm:h-4 text-yellow-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-200 hover:text-yellow-300 transition-colors flex items-center gap-2 group text-sm sm:text-base">
                  <ArrowRight size={14} className="sm:w-4 sm:h-4 text-yellow-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Contact Info */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 text-pink-300">Contact Us</h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin size={18} className="sm:w-5 sm:h-5 text-yellow-400 flex-shrink-0 mt-0.5 sm:mt-1" />
                <div>
                  <p className="text-gray-200 text-xs sm:text-sm leading-relaxed">
                    123 Rainbow Street<br />
                    Colorful City, CC 12345
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Phone size={18} className="sm:w-5 sm:h-5 text-green-400 flex-shrink-0 mt-0.5 sm:mt-1" />
                <div>
                  <p className="text-gray-200 text-xs sm:text-sm">+1 (555) 123-4567</p>
                  <p className="text-gray-200 text-xs sm:text-sm">+1 (555) 987-6543</p>
                </div>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Mail size={18} className="sm:w-5 sm:h-5 text-blue-400 flex-shrink-0 mt-0.5 sm:mt-1" />
                <div>
                  <p className="text-gray-200 text-xs sm:text-sm break-all">info@rainbowkids.school</p>
                  <p className="text-gray-200 text-xs sm:text-sm break-all">admission@rainbowkids.school</p>
                </div>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Clock size={18} className="sm:w-5 sm:h-5 text-pink-400 flex-shrink-0 mt-0.5 sm:mt-1" />
                <div>
                  <p className="text-gray-200 text-xs sm:text-sm">Mon - Fri: 7:00 AM - 6:00 PM</p>
                  <p className="text-gray-200 text-xs sm:text-sm">Sat: 8:00 AM - 2:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4 - Newsletter */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 text-blue-300">Stay Connected</h3>
            <p className="text-gray-200 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
              Subscribe to our newsletter for updates, events, and parenting tips!
            </p>
            <form className="space-y-2 sm:space-y-3">
              <div className="relative">
                <Mail size={16} className="sm:w-[18px] sm:h-[18px] absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 text-sm rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent backdrop-blur-sm"
                />
              </div>
              <button className="w-full bg-gradient-to-r from-yellow-400 to-pink-400 text-purple-900 font-bold py-2.5 sm:py-3 px-4 sm:px-6 text-sm sm:text-base rounded-lg hover:from-yellow-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2">
                Subscribe
                <Send size={16} className="sm:w-[18px] sm:h-[18px]" />
              </button>
            </form>
            <div className="pt-2 sm:pt-4 flex items-center gap-2">
              <Heart size={14} className="sm:w-4 sm:h-4 text-pink-400 fill-pink-400 flex-shrink-0" />
              <p className="text-gray-300 text-xs leading-relaxed">
                Join our community of 500+ happy families!
              </p>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/20"></div>

        {/* Bottom Bar */}
        <div className="py-4 sm:py-6 md:py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-gray-300 text-xs sm:text-sm text-center sm:text-left flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center sm:justify-start">
              <span>© 2025 Rainbow Kids School. All rights reserved.</span>
              <span className="flex items-center gap-1">
                Made with 
                <Heart size={12} className="sm:w-[14px] sm:h-[14px] text-pink-400 fill-pink-400 inline animate-pulse" /> 
                for children.
              </span>
            </p>
            <div className="flex flex-wrap justify-center sm:justify-end gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm">
              <a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors whitespace-nowrap">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors whitespace-nowrap">
                Terms of Service
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors whitespace-nowrap">
                Sitemap
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Decorative bottom paint strokes */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 sm:h-2 bg-gradient-to-r from-pink-400 via-yellow-400 via-blue-400 via-green-400 to-pink-400"></div>
    </footer>
  );
};

export default Footer;