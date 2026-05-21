import React, { useState, useEffect, useRef } from 'react';

const steps = [
  {
    number: '01',
    emoji: '📝',
    title: 'Define Job Requirements',
    description: 'Enter job description in plain English',
  },
  {
    number: '02',
    emoji: '🤖',
    title: 'AI Matches Candidates',
    description: 'Get ranked candidates from 500M+ database',
  },
  {
    number: '03',
    emoji: '🔒',
    title: 'Unlock Contact Details',
    description: 'Access verified email, phone & LinkedIn',
  },
  {
    number: '04',
    emoji: '🎉',
    title: 'Engage & Hire Faster',
    description: 'Reach out instantly and close positions quickly',
  },
];

export default function Steps() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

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

  return (
    <section
      ref={sectionRef}
      className={`py-10 bg-white overflow-hidden transition-all duration-1000 ${isVisible ? 'section-visible' : 'opacity-0 translate-y-10'}`}
    >
      <div className="max-w-[1280px] mx-auto w-full px-6 md:px-12">

        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Process badge */}
          <div
            className="inline-block text-white text-[12px] font-bold px-4 py-2 rounded-full mb-5 uppercase tracking-wider"
            style={{ background: 'linear-gradient(90deg, #1877F2 0%, #0A3D91 100%)' }}
          >
            <span className="text-[13px] font-medium text-white font-bold">Process</span>
          </div>

          <h2 className="text-[40px] md:text-[52px] font-extrabold text-[#0A1628] mb-4 leading-tight">
            HIRE IN 4 SIMPLE STEPS
          </h2>
          <p className="text-gray-500 text-[16px]">
            From job requirement to hiring — powered by AI.
          </p>
        </div>


        {/* Steps row */}
        <div className="relative flex flex-col lg:flex-row items-center lg:items-start justify-center gap-10 lg:gap-0">

          {/* Solid connector line (desktop only) */}
          <div
            className="hidden lg:block absolute top-[44px] left-[12%] right-[12%] h-0.5"
            style={{
              background: 'linear-gradient(90deg, #1B2B4D 0%, #1C3158 7.14%, #1D3664 14.29%, #1D3C70 21.43%, #1E427C 28.57%, #1E4888 35.71%, #1E4E95 42.86%, #1D54A1 50%, #1C5AAE 57.14%, #1A60BB 64.29%, #1866C9 71.43%, #156DD6 78.57%, #1073E3 85.71%, #097AF1 92.86%, #0080FF 100%)',
              zIndex: 0
            }}
          />

          {/* Sparkle icon on the connector between step 2 and 3 */}
          <div
            className="hidden lg:flex absolute top-[30px] items-center justify-center"
            style={{ left: 'calc(50% - 14px)', zIndex: 1 }}
          >

          </div>

          {steps.map((step, idx) => (
            <div
              key={idx}
              className={`flex-1 flex flex-col items-center text-center relative z-10 px-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Circle icon */}
              <div
                className="w-[88px] h-[88px] rounded-full bg-white flex items-center justify-center mb-6 hover:scale-110 transition-transform duration-300"
                style={{
                  border: '2px solid #1360B526',
                  boxShadow: '0px 9.6px 36.01px 0px #3074BE26'
                }}
              >
                <span className="text-[36px] leading-none">{step.emoji}</span>
              </div>

              {/* Step label */}
              <div
                className="text-[11px] font-bold uppercase tracking-widest mb-2"
                style={{ color: '#1360B5' }}
              >
                STEP {step.number}
              </div>

              {/* Title */}
              <h3 className="text-[18px] font-bold text-[#0B1F44] mb-2">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-[#475569] text-[14px] leading-relaxed max-w-[200px]">
                {step.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
