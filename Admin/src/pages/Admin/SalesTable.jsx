import React from 'react';
import { Trash2 } from 'lucide-react';

export default function SalesTable({ 
  filteredItems, 
  setSelectedItem,
  handleDeleteItem
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-center border-collapse min-w-[1460px] border border-slate-200">
        <thead>
          <tr className="bg-slate-100 text-slate-800 select-none border-b border-slate-200">
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">ID</th>
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Full Name</th>
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Professional Email ID</th>
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Contact Number</th>
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Alternate Contact Number</th>
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Current Location</th>
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Distribution Interest Location</th>
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Plan Selection</th>
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Preferred Language</th>
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">How Did You Hear About Us?</th>
            <th className="px-4 py-3.5 text-xs font-bold border border-slate-200">Preferred Time for Contact</th>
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
              {/* Centered ID */}
              <td className="px-4 py-3 text-xs text-slate-800 border border-slate-200">
                {item.id}
              </td>

              {/* Full Name */}
              <td className="px-4 py-3 text-xs font-semibold text-slate-900 border border-slate-200">
                {item.fullName}
              </td>

              {/* Professional Email ID */}
              <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">
                {item.email}
              </td>

              {/* Contact Number */}
              <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">
                {item.phone}
              </td>

              {/* Alternate Contact Number */}
              <td className="px-4 py-3 text-xs text-slate-650 border border-slate-200">
                {item.alternatePhone || <span className="text-slate-400 italic">Not Provided</span>}
              </td>

              {/* Current Location */}
              <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">
                {item.location}
              </td>

              {/* Distribution Interest Location */}
              <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200 font-medium">
                {item.interestLocation}
              </td>

              {/* Plan Selection */}
              <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">
                {item.plan}
              </td>

              {/* Preferred Language */}
              <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200">
                {item.language}
              </td>

              {/* How Did You Hear About Us? */}
              <td className="px-4 py-3 text-xs text-slate-650 border border-slate-200">
                {item.source}
              </td>

              {/* Preferred Time for Contact */}
              <td className="px-4 py-3 text-xs text-slate-700 border border-slate-200 font-bold">
                {item.contactTime}
              </td>

              <td className="px-4 py-3 border border-slate-200 text-center">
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
    </div>
  );
}
