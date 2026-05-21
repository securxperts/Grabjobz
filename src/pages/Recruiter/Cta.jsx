import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';

export default function Cta() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-12 lg:py-24 px-6 text-white text-center relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #155DFC 0%, #077CF4 50%, #00B8DB 100%)' }}
    >
      {/* Decorative circles */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-white/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-150px] right-[-50px] w-[400px] h-[400px] bg-cyan-400/20 rounded-full blur-3xl" />

      <div className="max-w-[1000px] mx-auto relative z-10">


        {/* Heading */}
        <h2 className={`text-[32px] sm:text-[40px] md:text-[56px] font-extrabold leading-[1.1] md:leading-[1.05] mb-6 transition-all duration-1000 delay-100 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          Ready to Transform <br className="hidden md:block" /> Your Hiring Process?
        </h2>

        {/* Subheading */}
        <p className={`text-[18px] md:text-[20px] text-white/80 max-w-2xl mx-auto mb-12 transition-all duration-1000 delay-200 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          Join 10,000+ recruiters and hiring teams using AI-powered recruitment tools to hire faster,reduce sourcing costs, and improve hiring quality.
        </p>

        {/* Buttons */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 transition-all duration-1000 delay-300 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button
            onClick={() => window.location.href = 'https://futurejobs.ai/waitlist'}
            className="px-8 py-3 bg-white text-[#1877F2] font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2 group active:scale-95 w-full sm:w-auto justify-center"
          >
            Start Free Trial
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => navigate("/contact")}
            className="px-8 py-3 bg-transparent border-2 border-white/30 text-white font-bold rounded-2xl hover:bg-white/10 transition-all active:scale-95 w-full sm:w-auto"
          >
            Book a Demo
          </button>
        </div>


      </div>
    </section>
  );
}
