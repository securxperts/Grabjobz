import React, { useEffect } from 'react';
import { FaCheck } from 'react-icons/fa';

/* ── Tiny toast ── */
export function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-[13px] font-medium px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce-once">
      <FaCheck className="text-green-400 text-[12px]" />
      {message}
    </div>
  );
}

/* ── Animated bar (progress bar fill on scroll) ── */
export function AnimatedBar({ width, color = '#1877F2', delay = 0 }) {
  return (
    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
      <div
        className="bar-fill h-1.5 rounded-full transition-all duration-1000 ease-out"
        style={{ 
          width: '0%', 
          '--target-width': width,
          background: color,
          transitionDelay: `${delay}ms`
        }}
      />
    </div>
  );
}

/* ── Animated chart bar (chart fill on scroll) ── */
export function AnimatedChartBar({ height, color, delay = 0 }) {
  return (
    <div
      className="chart-fill flex-1 rounded-t-sm self-end transition-all duration-1000 ease-out"
      style={{ 
        height: '0%', 
        '--target-height': `${height}%`,
        background: color,
        transitionDelay: `${delay}ms`
      }}
    />
  );
}

export function TypedText({ text }) {
  return <span>{text}</span>;
}

/* ── Feature Card ── */
export function FeatureCard({ icon: Icon, title, description, visual, badge, index, isVisible }) {
  return (
    <div
      className={`bg-white rounded-[21px] p-6 border border-gray-100 flex flex-col cursor-default relative overflow-hidden shadow-sm transition-all duration-700 ${isVisible ? 'card-visible translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {badge && (
        <div className="absolute top-4 right-4 bg-blue-50 text-[#1877F2] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
          {badge}
        </div>
      )}
      <div
        className="group w-[56px] h-[56px] rounded-[14px] flex items-center justify-center mb-5 flex-shrink-0 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-200"
        style={{ background: 'linear-gradient(135deg, #1877F2 0%, #0A3D91 100%)' }}
      >
        <Icon className="text-white text-xl transition-transform group-hover:rotate-12" />
      </div>
      <h3 className="text-[20px] font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-500 text-[14px] leading-relaxed mb-4 flex-grow">{description}</p>
      <div className="mt-auto animate-text-slide">{visual}</div>
    </div>
  );
}
