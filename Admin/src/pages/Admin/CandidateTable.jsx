import React from 'react';
import { Trash2 } from 'lucide-react';

export default function CandidateTable({ 
  filteredItems, 
  setSelectedItem,
  handleDeleteItem
}) {
  return (
    <table className="w-full text-center border-collapse min-w-[900px] border border-slate-200">
      <thead>
        <tr className="bg-slate-100 text-slate-800 select-none border-b border-slate-200">
          <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">ID</th>
          <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Full Name</th>
          <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Professional Email ID</th>
          <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Phone Number</th>
          <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Skills / Expertise</th>
          <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Years of Experience</th>
          <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Current Location</th>
          <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Resume / Portfolio Link</th>
          <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Actions</th>
        </tr>
      </thead>
      <tbody className="bg-white">
        {filteredItems.map((item) => (
          <tr 
            key={item.id}
            className="even:bg-slate-50/60 hover:bg-slate-100/60 transition-colors group cursor-pointer"
            onClick={() => setSelectedItem(item)}
          >
            {/* Centered Plain ID */}
            <td className="px-4 py-3 text-xs text-slate-800 border border-slate-200">
              {item.id}
            </td>

            <td className="px-4 py-3 text-xs font-semibold text-slate-900 border border-slate-200">
              {item.fullName}
            </td>
            
            <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">
              {item.email}
            </td>
            
            <td className="px-4 py-3 text-xs text-slate-650 border border-slate-200">
              {item.phone}
            </td>
            
            <td className="px-4 py-3 text-xs text-slate-650 border border-slate-200">
              {item.skills}
            </td>
            
            <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">
              {item.experience}
            </td>
            
            <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">
              {item.location}
            </td>
            
            <td className="px-4 py-3 border border-slate-200">
              {item.portfolioLink ? (
                <a
                  href={item.portfolioLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-blue-600 hover:underline text-xs"
                >
                  {item.portfolioLink}
                </a>
              ) : (
                <span className="text-xs text-slate-400 italic">N/A</span>
              )}
            </td>

            <td className="px-4 py-3 border border-slate-200">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteItem(item.id);
                }}
                className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all cursor-pointer inline-flex items-center justify-center"
                title="Delete Record"
              >
                <Trash2 size={16} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
