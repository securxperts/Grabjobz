import React from 'react';
import { LogOut } from 'lucide-react';

export default function Header({ handleLogout }) {
  return (
    <div className="sticky top-0 z-40 bg-[#0163D7] text-white px-6 md:px-8 py-5 flex flex-row items-center justify-between gap-4 shadow-md shrink-0 select-none">

      <div className="flex items-center gap-3">
        {/* Speedometer Icon */}
        <svg
          className="w-6 h-6 text-white shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        <div>
          <h1 className="text-lg font-bold tracking-tight">Dashboard</h1>
          <p className="text-purple-100 text-[10px] md:text-xs mt-0.5 font-medium">
            Manage your inquiries and receipts
          </p>
        </div>
      </div>

      {/* Logout pill button */}
      <button
        onClick={handleLogout}
        className="bg-white hover:bg-slate-100 text-slate-900 rounded-full px-5 py-2.5 text-sm font-black flex items-center gap-2 transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
      >
        <LogOut size={20} className="transform rotate-360" />
        <span>Logout</span>
      </button>
    </div>
  );
}
