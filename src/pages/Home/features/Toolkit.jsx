import React, { useState, useEffect, useRef } from 'react';
import { FaTerminal, FaEnvelope, FaChartBar } from 'react-icons/fa';
import { LuSquareTerminal } from "react-icons/lu";
import { LuRepeat2 } from "react-icons/lu";
import { FeatureCard, AnimatedChartBar, Toast } from './SharedComponents';

export default function ToolkitFeatures({ hideHeader }) {
  const [toast, setToast] = useState(null);
  const [sent, setSent] = useState(false);
  const [activeTag, setActiveTag] = useState(null);
  const [message, setMessage] = useState("Hi [Name], I found your profile and think you'd be a great fit...");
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

  const handleSend = () => {
    setSent(true);
    showToast('📨 Message sent to candidate!');
    setTimeout(() => setSent(false), 3000);
  };

  const features = [
    {
      icon: () => <LuSquareTerminal className="w-7 h-7 text-[#FFFFFF]" />,
      title: 'Boolean + AI Search',
      description: 'Combine precision with intelligence',
      visual: (
        <div className="bg-[#FFFBF5] rounded-xl p-4 w-full border border-orange-100">
          <div className="bg-white border border-orange-100 rounded-lg p-3 mb-3 text-[12px] font-mono text-gray-600 shadow-sm typing-reveal">
            (React <span className="font-bold text-blue-700">OR</span> Vue) <span className="font-bold text-blue-700">AND</span> Senior
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {['React', 'Vue.js', 'Senior'].map((tag, i) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className="px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all duration-200 tag-pop"
                style={{
                  background: activeTag === tag ? '#EA580C' : '#FFEDD5',
                  color: activeTag === tag ? '#fff' : '#EA580C',
                  transitionDelay: `${i * 80}ms`
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      icon: () => <LuRepeat2 className="w-7 h-7 text-[#FFFFFF]" />,
      title: 'Automated Outreach',
      description: 'Engage candidates instantly',
      visual: (
        <div className="bg-[#F8FAFF] rounded-xl p-4 w-full border border-gray-100">
          <textarea
            className="w-full bg-white rounded-lg p-3 mb-4 text-[12px] text-gray-700 shadow-sm border border-gray-100 resize-none typing-reveal"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button
            onClick={handleSend}
            className="w-full text-white font-semibold py-2.5 rounded-lg text-[13px] flex items-center justify-center gap-2 active:scale-95 transition-all duration-200"
            style={{ background: sent ? '#059669' : 'linear-gradient(90deg, #1877F2 0%, #0A3D91 100%)' }}
          >
            {sent ? 'Sent!' : 'Send Message'}
          </button>
        </div>
      ),
    },
    {
      icon: FaChartBar,
      title: 'Recruitment Analytics Dashboard',
      description: 'Track hiring performance',
      visual: (
        <div className="bg-[#FAFAFA] rounded-xl p-4 w-full border border-gray-100">
          <div className="flex items-end gap-1.5 h-[72px] mb-3">
            {[35, 55, 40, 70, 50, 82, 60].map((h, i) => (
              <AnimatedChartBar key={i} height={h} color="linear-gradient(0deg, #AD46FF 0%, #C27AFF 100%)" delay={i * 80} />
            ))}
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-gray-500">Weekly Activity</span>
            <span className="text-[#059669] font-bold">+32% ↑</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section ref={sectionRef} className={`pb-20 pt-10 bg-[#F9FAFB] ${isVisible ? 'section-visible' : ''}`}>
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
      <div className="max-w-[1280px] mx-auto w-full px-6 md:px-12">
        {!hideHeader && (
          <div className="text-center mb-14">
            <div
              className="inline-block text-white text-[12px] font-bold px-4 py-2 rounded-full mb-5 uppercase tracking-wider"
              style={{ background: 'linear-gradient(90deg, #1877F2 0%, #0A3D91 100%)' }}
            >
              Toolkit
            </div>
            <h2 className="text-[36px] md:text-[44px] font-extrabold text-gray-900 mb-4 uppercase">
              Recruitment Toolkit
            </h2>
            <p className="text-gray-500 text-[16px] max-w-2xl mx-auto leading-relaxed">
              Everything you need to manage and scale your hiring operations.
            </p>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-[-53px]">
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} index={i + 3} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
