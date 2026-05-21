import React, { useEffect, useRef, useState } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { modes } from '../../utils/constant';
import { useNavigate } from 'react-router-dom';

function ModeCard({ number, title, description, example, features, stat, imagePosition = 'right', totalModes = 4, imageSrc }) {
  const isLeft = imagePosition === 'left';
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (cardRef.current) {
            const els = cardRef.current.querySelectorAll('.animate-text-slide');
            els.forEach((el) => {
              el.classList.remove('in-view');
              // force reflow then add class to restart animation
              // eslint-disable-next-line no-unused-expressions
              el.offsetWidth;
              el.classList.add('in-view');
            });
          }
        } else {
          setIsVisible(false);
          if (cardRef.current) {
            const els = cardRef.current.querySelectorAll('.animate-text-slide');
            els.forEach((el) => el.classList.remove('in-view'));
          }
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`flex flex-col ${isLeft ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-16 items-center mb-12 lg:mb-24 ${isVisible ? 'card-visible' : ''}`}
    >
      {/* Text Content */}
      <div className="flex-1 w-full">
        {/* Step badge */}
        <div
          className="inline-block text-white text-[13px] font-bold px-5 py-2 rounded-full mb-2 tracking-wide"
          style={{ background: 'linear-gradient(90deg, #0A1628 0%, #1877F2 100%)' }}
        >
          STEP 0{number}
        </div>

        <h3 className="text-[32px] md:text-[32px] font-bold text-[#101828] leading-tight mb-2">
          {title}
        </h3>

        <p className="text-[#364153] text-[16px] leading-relaxed mb-2 max-w-lg">
          {description}
        </p>

        {example && (
          <div className="bg-[#EFF6FF] border border-[#0080FF33] rounded-2xl p-5 mb-2 max-w-lg">
            <p className="text-[#1E2939] text-[14px] leading-relaxed">{example}</p>
          </div>
        )}

        {/* Feature checklist */}
        <div className="space-y-3 mb-2">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <FaCheckCircle className="text-[#10B981] text-[18px] flex-shrink-0" />
              <span className="text-gray-700 text-[15px] font-medium">{feature}</span>
            </div>
          ))}
        </div>

        {/* Stat box */}
        <div
          className="rounded-2xl px-7 py-5 flex items-center justify-between shadow-lg"
          style={{ background: 'linear-gradient(90deg, #0A1628 0%, #1877F2 100%)' }}
        >
          <div className="animate-text-slide">
            <div className="text-[42px] font-extrabold text-white leading-none mb-1">{stat.number}</div>
            <div className="text-blue-200 text-[14px] font-medium">{stat.label}</div>
          </div>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
          </svg>
        </div>
      </div>

      {/* Image Content */}
      <div className="flex-1 relative w-full lg:max-w-[500px]">
        {/* Glow */}
        <div
          className="absolute inset-0 rounded-3xl opacity-15 blur-[80px]"
          style={{ background: 'linear-gradient(135deg, #1877F2, #0A3D91)' }}
        />
        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-[#0a0f1c]">
          <img
            src={imageSrc || '/Home/p.1.png'}
            alt={title}
            className="w-full object-cover h-[250px] sm:h-[350px] lg:h-[495px]"
          />
          {/* Step indicator card */}
          <div className="absolute bottom-5 left-5 right-5 bg-white rounded-2xl p-4 flex items-center gap-4 shadow-xl">
            <div
              className="w-12 h-12 rounded-full text-white flex items-center justify-center font-bold text-[16px] flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #1877F2 0%, #0A3D91 100%)' }}
            >
              0{number}
            </div>
            <div className="animate-text-slide">
              <div className="text-gray-400 text-[11px] font-semibold uppercase tracking-wide mb-0.5">
                Step 0{number} of 0{totalModes}
              </div>
              <div className="text-gray-900 font-bold text-[14px]">
                {title.split(' ').slice(0, 3).join(' ')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Product() {
  const navigate = useNavigate();

  return (
    <section id="how-it-works" className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1280px] mx-auto w-full px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <div
            className="inline-block text-white text-[12px] font-bold px-4 py-2 rounded-full mb-5 uppercase tracking-wider"
            style={{ background: 'linear-gradient(90deg, #1877F2 0%, #0A3D91 100%)' }}
          >
            How It Works
          </div>
          <h2 className="text-[40px] md:text-[52px] font-extrabold text-gray-900 leading-tight">
            HOW GRABJOBZ TRANSFORMS <br />
            <span style={{
              background: 'linear-gradient(90deg, #1B2B4D 0%, #1C3158 7.14%, #1D3664 14.29%, #1D3C70 21.43%, #1E427C 28.57%, #1E4888 35.71%, #1E4E95 42.86%, #1D54A1 50%, #1C5AAE 57.14%, #1A60BB 64.29%, #1866C9 71.43%, #156DD6 78.57%, #1073E3 85.71%, #097AF1 92.86%, #0080FF 100%), linear-gradient(0deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>RECRUITMENT</span>
          </h2>
          <p className='text-gray-500 text-[16px] mt-4'>From candidate sourcing to final hiring, GrabJobZ automates the entire recruitment lifecycle</p>
        </div>

        {/* Mode cards */}
        <div>
          {modes.map((mode, index) => (
            <ModeCard
              key={mode.number}
              number={mode.number}
              title={mode.title}
              description={mode.description}
              example={mode.example}
              features={mode.features}
              stat={mode.stat}
              imageSrc={mode.imageSrc}
              imagePosition={index % 2 === 1 ? 'left' : 'right'}
              totalModes={modes.length}
            />
          ))}
        </div>

        {/* CTA Banner */}
        <div
          className="rounded-2xl px-10 py-12 text-center text-white"
          style={{
            background: 'linear-gradient(135deg, #0A1628 0%, #0F2D5A 40%, #1340A0 75%, #1877F2 100%)',
          }}
        >
          <h2 className="text-[30px] md:text-[36px] font-bold mb-3">
            READY TO SCALE YOUR HIRING?
          </h2>
          <p className="text-[15px] text-blue-200 mb-8">
            Join 10,000+ companies using AI to hire faster and smarter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="px-8 py-3.5 bg-white text-[#1877F2] font-bold text-[15px] rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:-translate-y-0.5"
              onClick={() => {
                window.location.href = 'https://futurejobs.ai/waitlist';
              }}
            >
              Start Hiring Free
            </button>
            <button
              className="px-8 py-3.5 border-2 border-white/50 text-white font-bold text-[15px] rounded-xl hover:bg-white/10 transition-all"
              onClick={() => {
                navigate('/contact');
                window.scrollTo(0, 0);
              }}
            >
              Book a Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
