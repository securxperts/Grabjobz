import React from 'react';
import { Trash2 } from 'lucide-react';

export default function RecruiterTable({
  filteredItems,
  setSelectedItem,
  activeTab,
  handleDeleteItem
}) {
  const isCompany = activeTab === 'companyRecruiters';

  return (
    <div className="overflow-x-auto">
      <table className={`w-full text-center border-collapse border border-slate-200 ${isCompany ? 'min-w-[1980px]' : 'min-w-[1330px]'}`}>
        <thead>
          <tr className="bg-slate-100 text-slate-800 select-none border-b border-slate-200">
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">ID</th>

            {isCompany ? (
              <>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Company Name</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Recruiter Name</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Designation</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Point of Contact Name</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Company Size</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Industry Type</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Location</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Phone Number</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Official Email ID</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Personal Email ID</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Company Website</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Available Date for Call</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Preferred Time Slot</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Hiring Requirement</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Additional Notes</th>
              </>
            ) : (
              <>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Full Name</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Phone Number</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Professional Email ID</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Preferred Date & Time for Contact</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Alternate Contact Number (Optional)</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">How Did You Hear About Us?</th>
                <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Requirement / Message</th>
              </>
            )}
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200 w-20">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {filteredItems.map((item) => (
            <tr
              key={item.id}
              className="even:bg-slate-50/60 hover:bg-slate-100/60 transition-colors group cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              {/* Plain ID */}
              <td className="px-4 py-3 text-xs text-slate-800 border border-slate-200">
                {item.id}
              </td>

              {isCompany ? (
                <>
                  <td className="px-4 py-3 text-xs font-semibold text-slate-900 border border-slate-200">{item.companyName}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.recruiterName}</td>
                  <td className="px-4 py-3 text-xs text-slate-750 border border-slate-200">{item.designation}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.pocName}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.companySize}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.industryType}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.location}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.phone}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.officialEmail}</td>
                  <td className="px-4 py-3 text-xs text-slate-650 border border-slate-200">{item.personalEmail || <span className="text-slate-400 italic">N/A</span>}</td>
                  <td className="px-4 py-3 text-xs border border-slate-200">
                    {item.website ? (
                      <a href={item.website} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-blue-600 hover:underline">
                        {item.website}
                      </a>
                    ) : (
                      <span className="text-slate-400 italic">N/A</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.callDate}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.timeSlot}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.hiringRequirement || <span className="text-slate-400 italic">N/A</span>}</td>
                  <td className="px-4 py-3 text-xs text-slate-600 border border-slate-200 max-w-[200px] truncate" title={item.notes}>{item.notes || <span className="text-slate-400 italic">N/A</span>}</td>
                </>
              ) : (
                <>
                  <td className="px-4 py-3 text-xs font-semibold text-slate-900 border border-slate-200">{item.fullName}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.phone}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">{item.email}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200 font-medium">{item.preferredContactTime}</td>
                  <td className="px-4 py-3 text-xs text-slate-650 border border-slate-200">{item.alternatePhone || <span className="text-slate-400 italic">Not Provided</span>}</td>
                  <td className="px-4 py-3 text-xs text-slate-650 border border-slate-200">{item.source}</td>
                  <td className="px-4 py-3 text-xs text-slate-600 border border-slate-200 max-w-[250px] truncate" title={item.message}>{item.message}</td>
                </>
              )}
              {/* Delete action cell */}
              <td className="px-4 py-3 border border-slate-200 text-center" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteItem(item.id);
                  }}
                  className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                  title="Delete Record"
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
