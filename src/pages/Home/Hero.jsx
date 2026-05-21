import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { LuArrowRight } from "react-icons/lu";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger every time it enters the viewport
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false); // Reset when leaving so it can re-trigger
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative overflow-hidden text-white flex items-center ${isVisible ? 'section-visible' : ''}`}
      style={{
        background: "linear-gradient(135deg, #1B2B4D 0%, #1D3664 7.14%, #1E427C 14.29%, #1E4E95 21.43%, #1C5AAE 28.57%, #1866C9 35.71%, #1073E3 42.86%, #0080FF 50%, #1073E3 57.14%, #1866C9 64.29%, #1C5AAE 71.43%, #1E4E95 78.57%, #1E427C 85.71%, #1D3664 92.86%, #1B2B4D 100%)",
        minHeight: "1100px",
      }}
    >
      {/* Background decorative circles */}
      <div className="absolute top-[-100px] right-[-80px] w-[400px] h-[400px] rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #60A5FA, transparent)' }} />
      <div className="absolute bottom-[-100px] left-[20%] w-[300px] h-[300px] rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }} />

      <div className="max-w-[1400px] mx-auto w-full px-4 md:px-12 relative z-20 h-full">
        <div className="grid lg:grid-cols-[41%_70%] items-center h-[calc(90vh-0px)] min-h-[900px] lg:min-h-[1100px] pb-0">
          {/* Left Content */}
          <div className="pb-16 lg:pb-16 ">

            <h1 className="text-[52px] md:text-[55px] font-extrabold leading-[1.05] mb-6 text-white">
              Hire Top Talent in
              <span
                className="block text-transparent bg-clip-text"
                style={{
                  backgroundImage: "linear-gradient(90deg, #7DD3FC 0%, #BAE6FD 50%, #FFFFFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                60 Seconds
              </span>
              <span className="block">with AI Candidate Sourcing</span>
            </h1>

            <p className="text-blue-100 text-[18px] leading-relaxed mb-10 max-w-lg">
              GrabJobZ is an AI recruitment platform that helps 500K+ companies source, screen, and connect with qualified candidates instantly—faster than traditional job portals and ATS tools.
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-8 mb-10 p-4 rounded-xl" style={{ border: '1.32px solid #FFFFFF1A' }}>
              <div className="stat-item animate-flip-in" style={{ animationDelay: '0.1s' }}>
                <div className="text-[32px] font-extrabold text-white mt-3">60s</div>
                <div className="text-[12px] text-blue-200">Average time to first qualified <br />candidate match</div>
              </div>
              <div className="h-10 w-px bg-white/20" />
              <div className="stat-item animate-flip-in" style={{ animationDelay: '0.2s' }}>
                <div className="text-[32px] font-extrabold text-white">96%</div>
                <div className="text-[12px] text-blue-200">Recruiter satisfaction rate</div>
              </div>
              <div className="h-10 w-px bg-white/20" />
              <div className="stat-item animate-flip-in" style={{ animationDelay: '0.3s' }}>
                <div className="text-[32px] font-extrabold text-white">10x</div>
                <div className="text-[12px] text-blue-200">Compared to manual sourcing</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 items-center flex-wrap">
              <button
                className="px-6 py-4 bg-white text-[#146DD7] font-semibold text-[16px] rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2"
                onClick={() => {
                  window.location.href = 'https://futurejobs.ai/waitlist';
                }}
              >
                Start Hiring Free
                <LuArrowRight className="text-[#146DD7]" />
              </button>
              <button
                className="px-6 py-4 border-2 border-[#FFFFFF4D] text-[#FFFFFF] font-semibold text-[16px] rounded-xl hover:bg-white/10 transition-all"
                onClick={() => {
                  const element = document.getElementById('how-it-works');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                See How It Works
              </button>
            </div>

            {/* Trusted badge — below buttons */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mt-10">
              <div className="flex -space-x-2">
                <img src="/Home/Ic (1).jpg" alt="User" className="w-6 h-6 rounded-full border border-white/50 object-cover" />
                <img src="/Home/Ic (2).jpg" alt="User" className="w-6 h-6 rounded-full border border-white/50 object-cover" />
                <img src="/Home/Ic (3).jpg" alt="User" className="w-6 h-6 rounded-full border border-white/50 object-cover" />
              </div>
              <span className="text-[13px] text-white/90 font-medium">Trusted by 500,000+ recruiters worldwide</span>
            </div>
          </div>


          {/* Right: Hero image */}
          <div className="relative hidden lg:flex justify-center lg:justify-end items-end h-full w-full min-h-0">
            <img
              src="/Home/hero.png"
              alt="Recruiter using GrabJobZ AI"
              className="w-full max-w-[900px] object-contain drop-shadow-1xl z-20"
              style={{ filter: 'drop-shadow(0 30px 30px rgb(0 0 0 / 0.4))' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
