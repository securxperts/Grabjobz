import React, { useState, useEffect, useRef } from 'react';
import { FaUsers, FaUserTie, FaSearch, FaBuilding, FaBriefcase } from 'react-icons/fa';

function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const runAnimation = () => {
      const targetValue = parseInt(target.replace(/,/g, '')) || 0;
      if (targetValue === 0) return null;

      const duration = 2000; // 2 seconds for the count
      const frameRate = 1000 / 60;
      const totalFrames = duration / frameRate;
      const increment = targetValue / totalFrames;

      let currentFrame = 0;
      const timer = setInterval(() => {
        currentFrame++;
        if (currentFrame >= totalFrames) {
          setCount(targetValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(increment * currentFrame));
        }
      }, frameRate);
      return timer;
    };

    // Start initial animation
    let animationTimer = runAnimation();

    // Repeat every 5 seconds
    const repeatInterval = setInterval(() => {
      if (animationTimer) clearInterval(animationTimer);
      setCount(0); // Reset count to start over
      animationTimer = runAnimation();
    }, 5000);

    return () => {
      if (animationTimer) clearInterval(animationTimer);
      clearInterval(repeatInterval);
    };
  }, [isVisible, target]);

  return (
    <span ref={elementRef}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

function StatCard({ icon: Icon, number, label }) {
  // Simple regex to split number from suffix (like M+, +, etc.)
  const match = number.match(/^([\d,]+)(.*)$/);
  const numericPart = match ? match[1] : "0";
  const suffixPart = match ? match[2] : "";

  return (
    <div className="text-center bg-white py-10 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div 
        className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg transform transition-transform group-hover:scale-110"
        style={{ background: "linear-gradient(135deg, #0080FF 0%, #1B2B4D 100%)" }}
      >
        <Icon className="text-white text-2xl" />
      </div>
      <div className="text-4xl font-black text-gray-900 mb-2">
        <Counter target={numericPart} suffix={suffixPart} />
      </div>
      <div className="text-gray-500 text-sm font-semibold uppercase tracking-wider">{label}</div>
    </div>
  );
}

export default function Hiring() {
  return (
    <section className="py-10" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="max-w-[1800px] mx-auto w-full px-6 md:px-16">
        <h2 className="text-4xl font-inter font-bold mb-8 text-gray-900 text-center">
          TRUSTED AI HIRING PLATFORM
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-8 rounded-xl" style={{ minHeight: '270px' }}>
          <StatCard mb icon={FaUsers} number="500M+" label="Global Profiles" />
          <StatCard icon={FaBriefcase} number="10,000+" label="Companies Hiring" />
          <StatCard icon={FaSearch} number="1M+" label="Hires" />
          <StatCard icon={FaBuilding} number="20+" label=" Countries" />
        </div>
      </div>
    </section>
  );
}
