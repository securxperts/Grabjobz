import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { Menu } from 'lucide-react';

export default function AdminLayout() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('isAdminLoggedIn') !== 'true') {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <div className="h-screen text-slate-800 flex flex-row font-sans overflow-hidden bg-white">
      {/* Sidebar Component */}
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      {/* Right Content Column */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header Banner Component */}
        <Header handleLogout={handleLogout} />

        {/* Mobile menu trigger button */}
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="fixed bottom-6 right-6 p-4 bg-[#6A4BB8] text-white rounded-full shadow-2xl z-40 md:hidden flex items-center justify-center animate-bounce"
        >
          <Menu size={24} />
        </button>

        {/* Main Content Area */}
        <main className="flex-1 p-8 md:p-10 space-y-8 min-w-0 overflow-y-auto bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
