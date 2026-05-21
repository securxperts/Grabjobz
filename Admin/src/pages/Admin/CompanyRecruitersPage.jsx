import React, { useState, useEffect } from 'react';
import { Search, RefreshCw, AlertCircle } from 'lucide-react';
import { INITIAL_RECRUITERS } from './mockData';
import RecruiterTable from './RecruiterTable';
import DetailDrawer from './DetailDrawer';

export default function CompanyRecruitersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recruiters, setRecruiters] = useState(INITIAL_RECRUITERS);
  const [selectedItem, setSelectedItem] = useState(null);

  const fetchRecruiters = async (silent = false) => {
    if (!silent) {
      setIsLoading(true);
    }
    setError(null);
    try {
      const token = localStorage.getItem('adminToken');
      console.log('Sending token to fetch recruiters:', token);
      if (!token) {
        throw new Error("No active authentication token found. Please log out and log back in to renew your session.");
      }
      
      const response = await fetch('http://192.168.0.127:8000/forms/company', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.status === 401) {
        throw new Error("Session expired or unauthorized (401). Please log out and sign back in to renew your credentials.");
      }
      
      if (!response.ok) {
        throw new Error(`Failed to fetch company recruiters (status: ${response.status})`);
      }
      const data = await response.json();
      
      // Map API snake_case keys to camelCase keys expected by Table and DetailDrawer components
      const mapped = data.map((item) => ({
        id: String(item.id),
        companyName: item.company_name || '',
        recruiterName: item.recruiter_name || '',
        designation: item.designation || '',
        pocName: item.poc_name || '',
        companySize: item.company_size || '',
        industryType: item.industry_type || '',
        location: item.location || '',
        phone: item.phone_number || '',
        officialEmail: item.official_email || '',
        personalEmail: item.personal_email || '',
        website: item.company_website || '',
        callDate: item.available_date || '',
        timeSlot: item.preferred_time_slot || '',
        hiringRequirement: item.hiring_requirement || '',
        notes: item.additional_notes || '',
        status: item.status || 'Approved' // Keep a status field for local UI changes
      }));
      
      setRecruiters(mapped);
    } catch (err) {
      console.error('Error fetching company recruiters:', err);
      setError(err.message || 'Something went wrong while fetching recruiters.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRecruiters();
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchRecruiters(true);
  };

  const handleToggleStatus = (id) => {
    setRecruiters(prev => prev.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === 'Approved' ? 'Suspended' : 'Approved';
        return { ...item, status: nextStatus };
      }
      return item;
    }));
  };

  const handleDeleteItem = (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      setRecruiters(prev => prev.filter(item => item.id !== id));
      setSelectedItem(null);
    }
  };

  // Search filtering
  const term = searchTerm.toLowerCase();
  const filteredItems = recruiters.filter(r => {
    const companyVal = r.companyName || '';
    const recruiterVal = r.recruiterName || '';
    const emailVal = r.officialEmail || '';
    const idVal = String(r.id || '');
    return companyVal.toLowerCase().includes(term) ||
      recruiterVal.toLowerCase().includes(term) ||
      emailVal.toLowerCase().includes(term) ||
      idVal.toLowerCase().includes(term);
  });

  return (
    <>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
          Company Recruiters
        </h2>

        <button
          onClick={handleRefresh}
          disabled={isLoading || isRefreshing}
          className="border border-blue-500 text-blue-600 rounded-xl px-5 py-2.5 text-sm font-black flex items-center gap-2 hover:bg-blue-50/50 transition-all select-none cursor-pointer disabled:opacity-50"
        >
          <RefreshCw size={20} className={isRefreshing ? 'animate-spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-[0_4px_25px_rgba(0,0,0,0.015)]">
        {/* Filter and search bar */}
        <div className="p-4 border-b border-slate-200 flex flex-row items-center justify-between gap-4 bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search size={14} />
            </span>
            <input
              type="text"
              placeholder="Search company database..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-10 pl-9 pr-4 bg-white border border-slate-250 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-semibold text-xs"
            />
          </div>
        </div>

        {/* Dynamic Table State Handling */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 bg-white select-none">
            <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-xs font-bold text-slate-500 animate-pulse">Loading recruiters database...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 px-6 bg-white text-center select-none">
            <div className="p-3.5 bg-red-50 text-red-500 rounded-2xl mb-3.5 border border-red-100 shadow-sm">
              <AlertCircle size={24} />
            </div>
            <h4 className="text-sm font-black text-slate-800">Failed to Load Database</h4>
            <p className="mt-1 text-xs font-semibold text-slate-400 max-w-sm">{error}</p>
            <button
              onClick={() => fetchRecruiters(false)}
              className="mt-5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/10 cursor-pointer animate-fade-in"
            >
              Retry Connection
            </button>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 bg-white text-center select-none">
            <p className="text-sm font-black text-slate-800">No recruiters found</p>
            <p className="mt-1 text-xs font-medium text-slate-400">Try adjusting your search criteria or add new records.</p>
          </div>
        ) : (
          <RecruiterTable
            filteredItems={filteredItems}
            setSelectedItem={setSelectedItem}
            activeTab="companyRecruiters"
            handleDeleteItem={handleDeleteItem}
          />
        )}

        {/* Pagination footer bar */}
        <div className="p-4 border-t border-slate-200 flex items-center justify-end text-xs text-slate-500 bg-slate-50/50 select-none">
          <p className="font-semibold text-slate-400">Showing {filteredItems.length} records</p>
        </div>
      </div>

      <DetailDrawer
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        activeTab="companyRecruiters"
        handleDeleteItem={handleDeleteItem}
        handleToggleStatus={handleToggleStatus}
      />
    </>
  );
}
