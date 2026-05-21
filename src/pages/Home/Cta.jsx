import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

export default function CTA() {
  const navigate = useNavigate();
  return (
    <section
      className="relative py-24 text-white overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1B2B4D 0%, #1D3664 7.14%, #1E427C 14.29%, #1E4E95 21.43%, #1C5AAE 28.57%, #1866C9 35.71%, #1073E3 42.86%, #0080FF 50%, #1073E3 57.14%, #1866C9 64.29%, #1C5AAE 71.43%, #1E4E95 78.57%, #1E427C 85.71%, #1D3664 92.86%, #1B2B4D 100%)',
      }}
    >
      {/* Decorative circles */}
      <div className="absolute top-[-60px] right-[-60px] w-[300px] h-[300px] rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #60A5FA, transparent)' }} />
      <div className="absolute bottom-[-80px] left-[-40px] w-[280px] h-[280px] rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }} />
      <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #93C5FD, transparent)' }} />

      {/* Content */}
      <div className="max-w-[1280px] mx-auto w-full px-6 md:px-12 relative z-10">
        <div className="max-w-[680px] mx-auto text-center">
          {/* Top badge */}

          <h2 className="text-5xl font-extrabold leading-[1.1] mb-5">
            Start Hiring Smarter with AI
          </h2>
          <p className="text-[18px] text-blue-100 leading-relaxed mb-10">
            Reduce your time-to-hire by 10x and close positions faster.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button 
              className="bg-white text-[#1877F2] font-bold px-8 py-4 rounded-xl text-[15px] hover:bg-blue-50 transition-all shadow-lg hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
              onClick={() => {
                window.location.href = 'https://futurejobs.ai/waitlist';
              }}
            >
              Get Started Free
              <FaArrowRight className="text-[13px]" />
            </button>
          </div>

         {/* <p className="text-[13px] text-blue-200">
            No credit card required · 14-day free trial · Cancel anytime
          </p>*/}
        </div>
      </div>
    </section>
  );
}
