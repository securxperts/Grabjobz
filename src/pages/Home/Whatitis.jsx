import React, { useEffect, useRef, useState } from 'react';
import { FaRocket, FaLink, FaClock, FaChartLine, FaCheck, FaCogs, FaFilter } from 'react-icons/fa';

function FeatureCard({ icon: Icon, title }) {
  return (
    <div
      className="rounded-lg p-3 flex items-center gap-3 h-12 min-h-[60px] transition-transform hover:scale-[1.02]"
      style={{ background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)", border: "1.32px solid #DBEAFE" }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: "linear-gradient(135deg, #1B2B4D 0%, #1C3158 7.14%, #1D3664 14.29%, #1D3C70 21.43%, #1E427C 28.57%, #1E4888 35.71%, #1E4E95 42.86%, #1D54A1 50%, #1C5AAE 57.14%, #1A60BB 64.29%, #1866C9 71.43%, #156DD6 78.57%, #1073E3 85.71%, #097AF1 92.86%, #0080FF 100%)" }}
      >
        <Icon className="text-white text-md" />
      </div>
      <div className="text-[#1E2939] font-medium text-sm lg:text-base flex-1">{title}</div>
    </div>
  );
}



export default function WhatItIs() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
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
      className={`pt-2 pb-0 bg-white overflow-hidden transition-all duration-1000 ${isVisible ? 'section-visible' : ''}`}
    >
      <div className="max-w-[1800px] mx-auto w-full px-6 md:px-16 pt-8 pb-0 lg:py-12">
        <div className="grid lg:grid-cols-2 items-start">
          {/* Left Side - Mockup */}
          <div className="flex justify-center w-full lg:order-first">
            <div className="w-full relative animate-slide-in-left">
              <img
                src="/Home/h.2.png"
                alt="Platform Dashboard"
                className="w-full h-auto lg:h-[450px] object-contain block drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div>
            <h2 className=" text-4xl font-inter font-bold uppercase text-gray-900 mt-2 lg:mt-10 mb-4 ">
              What is GrabJobZ?
            </h2>

            <p className="text-gray-700 mb-3">
              GrabJobZ is an AI-powered talent sourcing and recruitment automation platform designed to help recruiters find, qualify, and engage top candidates faster.
            </p>

            <p className="text-gray-700 mb-3">
              Unlike traditional job boards, resume databases, or ATS systems, GrabJobZ:
            </p>
            <ul className="space-y-3 mb-3 ">
              <li className="flex items-start gap-3">
                <FaCheck className="text-blue-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700 text-md">Surfaces pre-qualified candidates using AI matching</span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheck className="text-blue-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700 text-md">Automates candidate outreach & engagement</span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheck className="text-blue-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700 text-md">Provides real-time hiring analytics</span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheck className="text-blue-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700 text-md">Combines sourcing, screening, and outreach in one unified dashboard</span>
              </li>
            </ul>
            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 ">
              <FeatureCard icon={FaRocket} title="AI Candidate Sourcing" />
              <FeatureCard icon={FaLink} title="Automated Candidate Outreach" />
              <FeatureCard icon={FaFilter} title="Smart Qualification & Filtering" />
              <FeatureCard icon={FaChartLine} title="Talent Pipeline Analytics" />
              <div className="sm:col-span-2 sm:flex sm:justify-center">
                <FeatureCard icon={FaCogs} title="Recruitment Workflow Automation" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
