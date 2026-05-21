import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaKey, FaFileAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import { HiOutlineLightBulb } from "react-icons/hi";
import { LuSquareTerminal } from "react-icons/lu";
import { FeatureCard, AnimatedBar, TypedText, Toast } from './SharedComponents';

export default function SourcingFeatures() {
  const [toast, setToast] = useState(null);
  const [unlocked, setUnlocked] = useState(false);
  const [exported, setExported] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const showToast = (msg) => setToast(msg);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleUnlock = () => {
    setUnlocked(true);
    showToast('✅ Contact details unlocked!');
    setTimeout(() => setUnlocked(false), 3500);
  };

  const handleExport = () => {
    setExported(true);
    showToast('📥 Exported to Excel successfully!');
    setTimeout(() => setExported(false), 3000);
  };

  const features = [
    {
      icon: HiOutlineLightBulb ,
      title: 'AI Candidate Search',
      description: 'Find candidates using natural language',
      visual: (
        <div className="bg-[#F8FAFF] rounded-xl p-4 w-full border border-gray-100">
          <div className="bg-white border border-gray-200 rounded-lg px-3 py-2.5 mb-4 text-[12px] text-gray-500 shadow-sm flex items-center gap-2">
            <HiOutlineLightBulb className="h-4 w-4 text-[#1877F2] text-[11px] flex-shrink-0" />
            <TypedText text='"senior developer react"' />
          </div>
          <div className="space-y-3">
            {[
              { name: 'John D.', score: '92%', width: '92%', delay: 200 },
              { name: 'Sara K.', score: '88%', width: '88%', delay: 380 },
              { name: 'Mike T.', score: '85%', width: '85%', delay: 560 },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #1877F2 0%, #0A3D91 100%)' }}
                >
                  {item.name[0]}
                </div>
                <div className="flex-1">
                  <div className="text-[11px] text-gray-600 mb-1">{item.name}</div>
                  <AnimatedBar width={item.width} delay={item.delay} />
                </div>
                <span className="text-[#10B981] font-bold text-[12px] w-8 text-right">{item.score}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      icon: FaKey,
      title: 'Contact Unlock',
      description: 'Access verified emails & phone numbers',
      visual: (
        <div className="bg-[#F8FAFF] rounded-xl p-4 w-full border border-gray-100">
          <div className="bg-white rounded-lg p-3 mb-2.5 flex items-center gap-2.5 shadow-sm border border-gray-50 transition-all duration-500 hover:border-blue-200 row-reveal">
            <FaPhone className={`text-[13px] flex-shrink-0 ${unlocked ? 'text-[#1877F2]' : 'text-gray-400'}`} />
            <span className={`text-[12px] tracking-widest transition-all duration-700 ${unlocked ? 'text-gray-800 font-semibold tracking-normal' : 'text-gray-400'}`}>
              {unlocked ? '+1 (415) 823-9102' : '+1 •••• •••• ••'}
            </span>
          </div>
          <div className="bg-white rounded-lg p-3 mb-4 flex items-center gap-2.5 shadow-sm border border-gray-50 transition-all duration-500 hover:border-blue-200 row-reveal" style={{ transitionDelay: '150ms' }}>
            <FaEnvelope className={`text-[13px] flex-shrink-0 ${unlocked ? 'text-[#1877F2]' : 'text-gray-400'}`} />
            <span className={`text-[12px] tracking-widest transition-all duration-700 ${unlocked ? 'text-gray-800 font-semibold tracking-normal' : 'text-gray-400'}`}>
              {unlocked ? 'john.doe@company.com' : '•••••@••••.com'}
            </span>
          </div>
          <button
            onClick={handleUnlock}
            className="w-full text-white font-semibold py-2.5 rounded-lg text-[13px] flex items-center justify-center gap-2 active:scale-95 transition-all duration-200"
            style={{ background: unlocked ? 'linear-gradient(90deg, #059669, #047857)' : 'linear-gradient(90deg, #1877F2 0%, #0A3D91 100%)' }}
          >
            {unlocked ? 'Unlocked!' : ' Unlock Contact'}
          </button>
        </div>
      ),
    },
    {
      icon: FaEnvelope,
      title: 'Email Deliverability Optimization',
      description: 'Avoid spam filters',
      visual: (
        <div className="bg-[#F0FFF8] rounded-xl p-4 w-full border border-green-100">
          <div className="space-y-2.5 mb-4">
            {[
              { name: 'John Doe', role: 'React Dev', match: '92%' },
              { name: 'Sara Khan', role: 'Node.js', match: '88%' },
              { name: 'Mike Taylor', role: 'UI/UX', match: '85%' },
            ].map((row, i) => (
              <div
                key={i}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 transition-all duration-300 row-reveal ${exported ? 'bg-green-100' : ''}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className={`w-2 h-2 rounded-full flex-shrink-0 transition-colors ${exported ? 'bg-green-500' : 'bg-green-300'}`} />
                <div className="text-[11px] text-gray-700 flex-1">{row.name}</div>
                <span className="text-[10px] font-bold text-green-600">{row.match}</span>
              </div>
            ))}
          </div>
          <button
            onClick={handleExport}
            className="w-full text-white font-semibold py-2.5 rounded-lg text-[13px] flex items-center justify-center gap-2 active:scale-95 transition-all duration-200"
            style={{ background: exported ? '#059669' : '#059669' }}
          >
            {exported ? 'Exported!' : 'Export to Excel'}
          </button>
        </div>
      ),
    },
  ];

  return (
    <section ref={sectionRef} className={`pt-10 pb-10 bg-[#F9FAFB] ${isVisible ? 'section-visible' : ''}`}>
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
      <div className="max-w-[1280px] mx-auto w-full px-6 md:px-12">
        {/* Header - Identical to original */}
        <div className="text-center mb-14">
          <div
            className="inline-block text-white text-[12px] font-bold px-4 py-2 rounded-full mb-5 uppercase tracking-wider"
            style={{ background: 'linear-gradient(90deg, #1877F2 0%, #0A3D91 100%)' }}
          >
            Features
          </div>
          <h2 className="text-[36px] md:text-[44px] font-extrabold text-gray-900 mb-4">
            ALL-IN-ONE RECRUITMENT TOOLKIT
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} index={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
