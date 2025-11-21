// src/components/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faChartLine,
  faUsers,
  faCog,
  faSignOutAlt,
} from '@fortawesome/free-solid-svg-icons';
import logo from '../assets/images/logo.png';

function Sidebar({ isSidebarOpen, toggleSidebar }) {
  // Function to determine active link styling
  const linkClass = ({ isActive }) =>
    `flex items-center p-3 rounded-md transition-colors duration-200
    ${isActive
      ? 'bg-sidebar-hover text-primary-blue font-semibold' // Active link style
      : 'text-gray-200 hover:bg-sidebar-hover hover:text-white' // Default and hover style
    }`;

  return (
    <>
      {/* Sidebar container */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40 bg-sidebar-bg text-white w-64 p-4 shadow-xl
          transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} /* Mobile toggle */
          md:translate-x-0                       /* Always visible on medium+ screens */
          transition-transform duration-300 ease-in-out
          flex flex-col                          /* Use flex-col for vertical layout */
        `}
      >
        {/* Logo and Dashboard Title */}
        <div className="flex items-center justify-center p-4 mb-8">
          <img src={logo} alt="Company Logo" className="w-10 h-10 rounded-full mr-3" />
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        </div>
        {/* Navigation Links */}
        <nav className="flex-grow"> {/* Flex-grow to make nav take available vertical space */}
          <ul>
            <li className="mb-2">
              <NavLink to="/" end className={linkClass} onClick={toggleSidebar}>
                <FontAwesomeIcon icon={faHome} className="mr-3" />
                Home
              </NavLink>
            </li>
            <li className="mb-2">
              <NavLink to="/analytics" className={linkClass} onClick={toggleSidebar}>
                <FontAwesomeIcon icon={faChartLine} className="mr-3" />
                Analytics
              </NavLink>
            </li>
            <li className="mb-2">
              <NavLink to="/users" className={linkClass} onClick={toggleSidebar}>
                <FontAwesomeIcon icon={faUsers} className="mr-3" />
                Users
              </NavLink>
            </li>
            <li className="mb-2">
              <NavLink to="/settings" className={linkClass} onClick={toggleSidebar}>
                <FontAwesomeIcon icon={faCog} className="mr-3" />
                Settings
              </NavLink>
            </li>
          </ul>
        </nav>
        {/* Logout button at the very bottom */}
        <div className="mt-auto pt-4 border-t border-gray-700"> {/* Add a top border for separation */}
            <NavLink
                to="/login"
                className="flex items-center p-3 rounded-md transition-colors duration-200 hover:bg-sidebar-hover text-gray-200 hover:text-white"
                onClick={toggleSidebar}
            >
                <FontAwesomeIcon icon={faSignOutAlt} className="mr-3" />
                Logout
            </NavLink>
        </div>
      </aside>

      {/* Overlay for mobile sidebar when open (closes sidebar when clicked outside) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
    </>
  );
}

export default Sidebar;