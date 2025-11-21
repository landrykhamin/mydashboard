// src/components/Header.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faBars } from '@fortawesome/free-solid-svg-icons';
import logo from '../assets/images/logo.png';
import userAvatar from '../assets/images/user-avatar.png';

function Header({ toggleSidebar }) {
  return (
    <header className="
      flex items-center justify-between p-4 bg-white shadow-md z-10
      fixed top-0 left-0 w-full                   /* Ensure it's fixed at the top and full width on mobile */
      md:static md:w-auto                        /* On MD+ screens: static, auto-width (NO md:ml-64 HERE) */
      border-b border-gray-200                    /* Subtle border at the bottom */
      h-[64px]                                    /* Explicitly define header height for consistent layout */
    ">
      <div className="flex items-center space-x-2">
        {/* Mobile menu toggle button (visible only on small screens) */}
        <button
          className="md:hidden p-2 text-gray-600 hover:text-gray-800 focus:outline-none"
          onClick={toggleSidebar}
        >
          <FontAwesomeIcon icon={faBars} size="lg" />
        </button>
        {/* Mobile-only Dashboard Title (visible when sidebar is usually hidden) */}
        <div className="flex items-center md:hidden">
            <img src={logo} alt="Company Logo" className="w-8 h-8 rounded-full mr-2" />
            <h1 className="text-lg font-semibold text-gray-800">Dashboard</h1>
        </div>
        {/* Desktop-only Dashboard Title */}
        <h1 className="text-xl font-bold text-gray-800 hidden md:block">Dashboard Overview</h1>
      </div>

      {/* Search Bar (hidden on very small screens, shown on SM+ and above) */}
      <div className="flex-grow max-w-md mx-4 hidden sm:block">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent text-gray-700 bg-gray-50"
          />
          <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>
      {/* User Info */}
      <div className="flex items-center space-x-4">
        <span className="text-gray-700 font-medium hidden md:block">John Doe</span>
        <img src={userAvatar} alt="User Avatar" className="w-10 h-10 rounded-full object-cover border-2 border-primary-blue" />
      </div>
    </header>
  );
}

export default Header;