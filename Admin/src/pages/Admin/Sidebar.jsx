import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BriefcaseBusiness, BadgeCheck, GraduationCap, Handshake, X } from 'lucide-react';

export default function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <>
      {/* Sidebar background overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-45 md:hidden animate-fade-in"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR NAVIGATION PANEL */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 flex flex-col z-50 transition-transform duration-300 md:relative md:translate-x-0 shrink-0 h-screen
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        
        {/* Brand / Logo Section */}
        <div className="h-[85px] border-b border-slate-200 flex items-center justify-between px-6 shrink-0 bg-white">
          <div className="flex items-center justify-start flex-1">
            <img 
              src="/Grab job Final Logo.png" 
              alt="GrabJobZ Logo" 
              className="h-16 w-auto object-contain"
            />
          </div>
          {/* Mobile close button */}
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Links matching layout */}
        <nav className="flex-1 px-4 py-8 space-y-3 overflow-y-auto">
          
          {/* Company Recruiters Tab */}
          <Link
            to="/admin/company-recruiters"
            onClick={() => setIsSidebarOpen(false)}
            className={`
              w-full flex items-center justify-start gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all group
              ${currentPath === '/admin/company-recruiters' 
                ? 'bg-[#0163D7] text-white shadow-lg shadow-purple-500/15' 
                : 'text-slate-600 hover:text-[#0163D7] hover:bg-purple-50/50'}
            `}
          >
            <BriefcaseBusiness size={24} className={currentPath === '/admin/company-recruiters' ? 'text-white' : 'text-slate-500 group-hover:text-[#0163D7]'} />
            <span>Company Recruiters</span>
          </Link>

          {/* Freelance Recruiters Tab */}
          <Link
            to="/admin/freelance-recruiters"
            onClick={() => setIsSidebarOpen(false)}
            className={`
              w-full flex items-center justify-start gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all group
              ${currentPath === '/admin/freelance-recruiters' 
                ? 'bg-[#0163D7] text-white shadow-lg shadow-purple-500/15' 
                : 'text-slate-600 hover:text-[#0163D7] hover:bg-purple-50/50'}
            `}
          >
            <BadgeCheck size={24} className={currentPath === '/admin/freelance-recruiters' ? 'text-white' : 'text-slate-500 group-hover:text-[#0163D7]'} />
            <span>Freelance Recruiters</span>
          </Link>

          {/* Candidates Tab */}
          <Link
            to="/admin/candidates"
            onClick={() => setIsSidebarOpen(false)}
            className={`
              w-full flex items-center justify-start gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all group
              ${currentPath === '/admin/candidates' 
                ? 'bg-[#0163D7] text-white shadow-lg shadow-purple-500/15' 
                : 'text-slate-600 hover:text-[#0163D7] hover:bg-purple-50/50'}
            `}
          >
            <GraduationCap size={24} className={currentPath === '/admin/candidates' ? 'text-white' : 'text-slate-500 group-hover:text-[#0163D7]'} />
            <span>Candidates</span>
          </Link>

          {/* Sales Partners Tab */}
          <Link
            to="/admin/partners"
            onClick={() => setIsSidebarOpen(false)}
            className={`
              w-full flex items-center justify-start gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all group
              ${currentPath === '/admin/partners' 
                ? 'bg-[#0163D7] text-white shadow-lg shadow-purple-500/15' 
                : 'text-slate-600 hover:text-[#0163D7] hover:bg-purple-50/50'}
            `}
          >
            <Handshake size={24} className={currentPath === '/admin/partners' ? 'text-white' : 'text-slate-500 group-hover:text-[#0163D7]'} />
            <span>Sales Partners</span>
          </Link>
        </nav>
      </aside>
    </>
  );
}
