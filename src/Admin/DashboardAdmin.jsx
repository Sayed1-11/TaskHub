import React from 'react'
import { Outlet } from 'react-router-dom'
import SideNav from './SideNav'
import GlobalBackground from '../Components/GlobalBackground'

const DashboardAdmin = () => {
  return (
    <>
      <GlobalBackground />
      <div className="flex min-h-screen text-slate-300 antialiased overflow-x-hidden relative z-0">
        {/* Sidebar */}
        <SideNav />

        {/* Main Content — add top padding on mobile for the fixed topbar */}
        <main className="flex-1 min-w-0 pt-16 lg:pt-0">
          <div className="relative min-h-screen">
            <div className="absolute top-0 right-0 w-[30%] h-[30%] bg-fuchsia-600/8 blur-[140px] rounded-full pointer-events-none" />
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
};

export default DashboardAdmin
