import React from "react";

export const sectionHeading = "text-xl sm:text-2xl font-bold text-[#1E3A5F] leading-tight";
export const para = "text-sm sm:text-base leading-relaxed text-[#4A5565] font-inter";

export const BulletList = ({ items, color = "#0080FF" }) => (
  <ul className="space-y-6">
    {items.map((item, i) => (
      <li key={i} className="flex items-start gap-2 group">
        <span 
          className="shrink-0 w-1.5 h-1.5 rounded-full mt-2" 
          style={{ backgroundColor: color }}
        />
        <span className={para}>{item}</span>
      </li>
    ))}
  </ul>
);

export const SectionHeader = ({ icon, title, gradient = "bg-[#0080FF]", bgStyle }) => (
  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-start mb-6">
    <div 
      className={`p-3 rounded-xl text-white shrink-0 self-start ${gradient}`}
      style={bgStyle}
    >
      {icon}
    </div>
    <h2 className={sectionHeading}>{title}</h2>
  </div>
);

