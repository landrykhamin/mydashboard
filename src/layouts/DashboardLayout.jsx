// src/layouts/DashboardLayout.jsx
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    // Main container for the entire dashboard layout
    // flex-col on small screens (sidebar hidden), md:flex-row on medium+ (sidebar beside content)
    <div className="min-h-screen flex flex-col md:flex-row bg-light-bg">
      {/* Sidebar Component */}
      <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main content wrapper:
          - flex-1: Allows it to take up remaining horizontal space in md:flex-row layout.
          - flex flex-col: Organizes Header and main content vertically.
          - md:ml-64: Pushes this entire content block over by the sidebar's width (64 units = 16rem = 256px)
                      on medium and larger screens, clearing space for the fixed sidebar.
          - pt-[64px]: On small screens, provides top padding to clear the fixed header.
                       (Header has `h-[64px]`)
          - md:pt-0: On medium+ screens, header becomes static and doesn't require this top padding anymore.
      */}
      <div className="flex-1 flex flex-col md:ml-64 pt-[64px] md:pt-0"> {/* <-- IMPORTANT CHANGES HERE */}
        {/* Header Component */}
        <Header toggleSidebar={toggleSidebar} />

        {/* Main Content Area for pages
            - flex-1: Allows it to take up remaining vertical space (below Header).
            - p-4 md:p-6: Responsive padding.
            - overflow-y-auto: Allows content to scroll within this area.
        */}
        <main className="
          flex-1
          p-4 md:p-6
          bg-light-bg
          overflow-y-auto
        ">
          <Outlet /> {/* This is where nested routes (Home, Analytics, Users, Settings) will be rendered */}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;