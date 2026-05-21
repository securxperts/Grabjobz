import React from 'react';
import { X, ExternalLink, Briefcase, Users, Award, AlertCircle } from 'lucide-react';

export default function DetailDrawer({ 
  selectedItem, 
  setSelectedItem, 
  activeTab, 
  handleDeleteItem, 
  handleToggleStatus 
}) {
  if (!selectedItem) return null;

  const isCompanyRecruiter = activeTab === 'companyRecruiters';
  const isFreelanceRecruiter = activeTab === 'freelanceRecruiters';
  const isCandidate = activeTab === 'candidates';
  const isPartner = activeTab === 'partners';

  return (
    <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-50 flex justify-end animate-fade-in">
      <div
        className="absolute inset-0"
        onClick={() => setSelectedItem(null)}
      />
      <div className="w-full max-w-lg bg-white border-l border-slate-200 h-full flex flex-col relative z-10 shadow-2xl p-8 overflow-y-auto">

        <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs text-[#6A4BB8] font-black uppercase tracking-widest">{selectedItem.id}</span>
            <h3 className="text-lg font-black text-slate-900 mt-1">Detailed Record</h3>
          </div>
          <button
            onClick={() => setSelectedItem(null)}
            className="p-2 text-slate-500 hover:text-slate-850 hover:bg-slate-100 rounded-xl"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6 flex-1">
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center font-bold text-[#6A4BB8] text-xl border border-purple-100 shadow-md">
              {isCompanyRecruiter ? <Briefcase size={24} /> : isFreelanceRecruiter ? <Briefcase size={24} /> : isCandidate ? <Users size={24} /> : <Award size={24} />}
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-base">
                {isCompanyRecruiter 
                  ? selectedItem.companyName 
                  : selectedItem.fullName || selectedItem.recruiterName}
              </h4>
              <p className="text-xs text-slate-500 font-medium mt-0.5">{selectedItem.email || selectedItem.officialEmail}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2">Information Fields</h5>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">ID Code</span>
                <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.id}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Contact Phone</span>
                <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.phone || 'N/A'}</span>
              </div>

              {isCompanyRecruiter && (
                <>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Company Name</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.companyName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Recruiter Name</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.recruiterName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Designation</span>
                    <span className="text-sm font-bold text-[#6A4BB8] mt-1 block">{selectedItem.designation}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Point of Contact</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.pocName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Company Size</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.companySize}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Industry Type</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.industryType}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Location</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.location}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Official Email</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.officialEmail}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Personal Email</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.personalEmail || 'N/A'}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Company Website</span>
                    {selectedItem.website ? (
                      <a
                        href={selectedItem.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 font-semibold mt-1 flex items-center gap-1 hover:underline"
                      >
                        {selectedItem.website}
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400 italic">N/A</span>
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Available Date for Call</span>
                    <span className="text-sm font-bold text-amber-700 mt-1 block">{selectedItem.callDate}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Preferred Time Slot</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.timeSlot}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Hiring Requirement</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.hiringRequirement || 'N/A'}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Additional Notes</span>
                    <p className="text-xs text-slate-650 mt-1 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">{selectedItem.notes || 'N/A'}</p>
                  </div>
                </>
              )}

              {isFreelanceRecruiter && (
                <>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Full Name</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.fullName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Phone Number</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.phone}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Professional Email ID</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.email}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Preferred Contact Schedule</span>
                    <span className="text-sm font-bold text-amber-700 mt-1 block">{selectedItem.preferredContactTime}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Alternate Contact Number</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.alternatePhone || <span className="text-slate-450 italic">Not Provided</span>}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">How Did You Hear About Us?</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.source}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Requirement / Message</span>
                    <p className="text-xs text-slate-650 mt-1 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">{selectedItem.message}</p>
                  </div>
                </>
              )}

              {isCandidate && (
                <>
                  <div className="col-span-2">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Skills & Expertise</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.skills}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Years of Experience</span>
                    <span className="text-sm font-bold text-amber-700 mt-1 block">{selectedItem.experience}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Current Location</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.location}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Portfolio Link</span>
                    {selectedItem.portfolioLink ? (
                      <a
                        href={selectedItem.portfolioLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#6A4BB8] font-bold mt-1.5 flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <ExternalLink size={12} />
                        {selectedItem.portfolioLink}
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400 italic">Not Provided</span>
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Applied Date</span>
                    <span className="text-sm font-semibold text-slate-650 mt-1 block">{selectedItem.joined}</span>
                  </div>
                </>
              )}

              {isPartner && (
                <>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Alternate Contact</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.alternatePhone || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Current Location</span>
                    <span className="text-sm font-semibold text-slate-800 mt-1 block">{selectedItem.location}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Distribution Interest Location</span>
                    <span className="text-sm font-bold text-[#6A4BB8] mt-1 block">{selectedItem.interestLocation}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Selected Plan</span>
                    <span className="text-sm font-bold text-slate-850 mt-1 block">{selectedItem.plan}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Preferred Language</span>
                    <span className="text-sm font-semibold text-slate-700 mt-1 block">{selectedItem.language}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Referral Source</span>
                    <span className="text-xs text-slate-600 mt-1 block">{selectedItem.source}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Contact Preference</span>
                    <span className="text-sm font-bold text-purple-650 mt-1 block">{selectedItem.contactTime} Schedule</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Registered Date</span>
                    <span className="text-sm font-semibold text-slate-650 mt-1 block">{selectedItem.joined}</span>
                  </div>
                </>
              )}
            </div>

            <div className="pt-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Registration Status</span>
              <span className={`inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 rounded-full border mt-2 ${
                selectedItem.status === 'Approved' || selectedItem.status === 'Verified' || selectedItem.status === 'Hired'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-250'
                  : selectedItem.status === 'Pending' || selectedItem.status === 'Applied' || selectedItem.status === 'Interviewing' || selectedItem.status === 'Shortlisted'
                    ? 'bg-amber-50 text-amber-700 border-amber-250'
                    : 'bg-red-50 text-red-700 border-red-250'
              }`}>
                <span className={`w-2 h-2 rounded-full ${
                  selectedItem.status === 'Approved' || selectedItem.status === 'Verified' || selectedItem.status === 'Hired'
                    ? 'bg-emerald-500'
                    : selectedItem.status === 'Pending' || selectedItem.status === 'Applied' || selectedItem.status === 'Interviewing' || selectedItem.status === 'Shortlisted'
                      ? 'bg-amber-500'
                      : 'bg-red-500'
                }`}></span>
                {selectedItem.status}
              </span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-500 text-xs flex gap-2">
            <AlertCircle size={16} className="text-[#6A4BB8] shrink-0" />
            <span>Changing approval states alters candidate notification triggers, billing limits, or referral link generation.</span>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 flex items-center justify-between gap-3 bg-white mt-auto">
          <button
            onClick={() => handleDeleteItem(selectedItem.id, activeTab.slice(0, -1))}
            className="px-4 py-3 border border-red-200 hover:bg-red-50 text-red-600 rounded-2xl text-xs font-bold transition-all"
          >
            Delete Record
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => setSelectedItem(null)}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs font-bold transition-all"
            >
              Cancel
            </button>
            <button
              onClick={() => handleToggleStatus(selectedItem.id, activeTab.slice(0, -1))}
              className="px-5 py-3 bg-[#6A4BB8] hover:bg-[#5a3da0] text-white rounded-2xl text-xs font-bold transition-all shadow-lg shadow-purple-500/10"
            >
              Toggle Approval Status
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
