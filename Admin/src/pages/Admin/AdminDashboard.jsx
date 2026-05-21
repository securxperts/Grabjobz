import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, RefreshCw, Menu, ChevronDown } from 'lucide-react';
import { INITIAL_RECRUITERS, INITIAL_CANDIDATES, INITIAL_SALES_PARTNERS } from './mockData';
import Header from './Header';
import Sidebar from './Sidebar';
import RecruiterTable from './RecruiterTable';
import CandidateTable from './CandidateTable';
import SalesTable from './SalesTable';
import DetailDrawer from './DetailDrawer';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('companyRecruiters'); // companyRecruiters, freelanceRecruiters, candidates, partners
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Dynamic list states
  const [recruiters, setRecruiters] = useState(INITIAL_RECRUITERS);
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [partners, setPartners] = useState(INITIAL_SALES_PARTNERS);

  // Selected item details for drawer/modal
  const [selectedItem, setSelectedItem] = useState(null);

  // Authentication check
  useEffect(() => {
    if (localStorage.getItem('isAdminLoggedIn') !== 'true') {
      navigate('/admin/login');
    }
    document.title = 'Admin Dashboard | GrabJobZ';
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    navigate('/admin/login');
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  // Reset filters when active tab changes
  useEffect(() => {
    setSearchTerm('');
    setStatusFilter('All');
    setSelectedItem(null);
  }, [activeTab]);

  // Actions
  const handleToggleStatus = (id, type) => {
    if (type === 'recruiter' || type === 'companyRecruiter' || type === 'freelanceRecruiter') {
      setRecruiters(prev => prev.map(item => {
        if (item.id === id) {
          const nextStatus = item.status === 'Approved' ? 'Suspended' : item.status === 'Pending' ? 'Approved' : 'Approved';
          return { ...item, status: nextStatus };
        }
        return item;
      }));
    } else if (type === 'candidate') {
      setCandidates(prev => prev.map(item => {
        if (item.id === id) {
          const nextStatus = item.status === 'Shortlisted' ? 'Hired' : item.status === 'Hired' ? 'Shortlisted' : 'Shortlisted';
          return { ...item, status: nextStatus };
        }
        return item;
      }));
    } else if (type === 'partner') {
      setPartners(prev => prev.map(item => {
        if (item.id === id) {
          const nextStatus = item.status === 'Verified' ? 'Suspended' : item.status === 'Pending' ? 'Verified' : 'Verified';
          return { ...item, status: nextStatus };
        }
        return item;
      }));
    }
    setSelectedItem(null);
  };

  const handleDeleteItem = (id, type) => {
    if (confirm(`Are you sure you want to remove this ${type}?`)) {
      if (type === 'recruiter' || type === 'companyRecruiter' || type === 'freelanceRecruiter') {
        setRecruiters(prev => prev.filter(item => item.id !== id));
      } else if (type === 'candidate') {
        setCandidates(prev => prev.filter(item => item.id !== id));
      } else if (type === 'partner') {
        setPartners(prev => prev.filter(item => item.id !== id));
      }
      setSelectedItem(null);
    }
  };

  // Filter lists based on Search term
  const getFilteredData = () => {
    const term = searchTerm.toLowerCase();
    if (activeTab === 'companyRecruiters' || activeTab === 'freelanceRecruiters') {
      const isFreelance = activeTab === 'freelanceRecruiters';
      return recruiters.filter(r => {
        const matchesType = isFreelance ? r.type === 'Freelance' : r.type === 'Company';
        const companyVal = r.companyName || r.company || '';
        const recruiterVal = r.recruiterName || r.fullName || r.contact || '';
        const emailVal = r.officialEmail || r.email || '';
        const matchesSearch = companyVal.toLowerCase().includes(term) ||
          recruiterVal.toLowerCase().includes(term) ||
          emailVal.toLowerCase().includes(term) ||
          r.id.toLowerCase().includes(term);
        return matchesType && matchesSearch;
      });
    } else if (activeTab === 'candidates') {
      return candidates.filter(c => {
        const matchesSearch = c.fullName.toLowerCase().includes(term) ||
          c.skills.toLowerCase().includes(term) ||
          c.email.toLowerCase().includes(term) ||
          c.location.toLowerCase().includes(term) ||
          c.id.toLowerCase().includes(term);
        return matchesSearch;
      });
    } else {
      return partners.filter(p => {
        const matchesSearch = p.fullName.toLowerCase().includes(term) ||
          p.interestLocation.toLowerCase().includes(term) ||
          p.email.toLowerCase().includes(term) ||
          p.plan.toLowerCase().includes(term) ||
          p.id.toLowerCase().includes(term);
        return matchesSearch;
      });
    }
  };

  const filteredItems = getFilteredData();

  return (
    <div
      className="h-screen text-slate-800 flex flex-row font-sans overflow-hidden bg-white"
    >
      {/* Sidebar Component */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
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

          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {activeTab === 'companyRecruiters' && 'Company Recruiters'}
              {activeTab === 'freelanceRecruiters' && 'Freelance Recruiters'}
              {activeTab === 'candidates' && 'Candidate Database'}
              {activeTab === 'partners' && 'Sales Partnerships'}
            </h2>

            <button
              onClick={handleRefresh}
              className="border border-blue-500 text-blue-600 rounded-xl px-4 py-2 text-xs font-black flex items-center gap-2 hover:bg-blue-50/50 transition-all select-none cursor-pointer"
            >
              <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
              <span>Refresh</span>
            </button>
          </div>

          {/* TABLE CONTAINER CARD */}
          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-[0_4px_25px_rgba(0,0,0,0.015)]">

            {/* Filter and search bar */}
            <div className="p-4 border-b border-slate-200 flex flex-row items-center justify-between gap-4 bg-slate-50/50">
              <div className="relative flex-1 max-w-md">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Search size={14} />
                </span>
                <input
                  type="text"
                  placeholder={`Search database...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full h-10 pl-9 pr-4 bg-white border border-slate-250 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-semibold text-xs"
                />
              </div>
            </div>

            {/* Dinamically Render Table based on selected tab */}
            <div className="overflow-x-auto">
              {(activeTab === 'companyRecruiters' || activeTab === 'freelanceRecruiters') && (
                <RecruiterTable
                  filteredItems={filteredItems}
                  setSelectedItem={setSelectedItem}
                  handleToggleStatus={handleToggleStatus}
                  handleDeleteItem={handleDeleteItem}
                  activeTab={activeTab}
                />
              )}
              {activeTab === 'candidates' && (
                <CandidateTable
                  filteredItems={filteredItems}
                  setSelectedItem={setSelectedItem}
                  handleToggleStatus={handleToggleStatus}
                  handleDeleteItem={handleDeleteItem}
                />
              )}
              {activeTab === 'partners' && (
                <SalesTable
                  filteredItems={filteredItems}
                  setSelectedItem={setSelectedItem}
                  handleToggleStatus={handleToggleStatus}
                  handleDeleteItem={handleDeleteItem}
                />
              )}
            </div>

            {/* Pagination footer bar */}
            <div className="p-4 border-t border-slate-200 flex items-center justify-end text-xs text-slate-500 bg-slate-50/50 select-none">
              <p className="font-semibold text-slate-400">Showing {filteredItems.length} records</p>
            </div>
          </div>
        </main>
      </div>

      {/* Slide drawer details modal component */}
      <DetailDrawer
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        activeTab={activeTab}
        handleDeleteItem={handleDeleteItem}
        handleToggleStatus={handleToggleStatus}
      />
    </div>
  );
}
