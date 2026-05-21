import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlay, FaArrowRight } from 'react-icons/fa';

export default function Action() {
  const [isVisible, setIsVisible] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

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
    <section id="video-tour" ref={sectionRef} className="py-20 bg-[#F1F5FE] overflow-hidden">
      <div className="max-w-[1280px] mx-auto w-full px-6 md:px-12">
        {/* Header */}
        <div className={`text-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          <div
            className="inline-block text-white text-[12px] font-bold px-4 py-2 rounded-full mb-5 uppercase tracking-wider"
            style={{ background: 'linear-gradient(90deg, #1877F2 0%, #0A3D91 100%)' }}
          >
            Product Tour
          </div>
          <h2 className="text-[36px] md:text-[44px] font-extrabold text-gray-900 mb-4">
            See How AI Recruitment Works with GrabJobZ

          </h2>
          
        </div>

        {/* Video player card */}
        <div className="max-w-[860px] mx-auto">
          <div
            className="relative rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #0A1628 0%, #0D2244 40%, #1340A0 80%, #1877F2 100%)',
              aspectRatio: '16/9',
            }}
          >
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-5 py-3 bg-black/30 border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <div className="flex-1 mx-4 bg-white/10 rounded-full px-4 py-1">
                <span className="text-white/50 text-[11px]">app.grabjobz.com/search</span>
              </div>
            </div>

            {/* Mockup content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-10">
              {/* AI Search result rows */}
              <div className="w-3/4 space-y-3 mb-8">
                {[
                  { name: 'Alex Johnson', role: 'Senior React Developer', match: '96%', color: '#10B981' },
                  { name: 'Priya Sharma', role: 'Full Stack Engineer', match: '92%', color: '#10B981' },
                  { name: 'Marcus Lee', role: 'Frontend Architect', match: '88%', color: '#3B82F6' },
                  { name: 'Sarah Chen', role: 'JavaScript Expert', match: '85%', color: '#3B82F6' },
                ].map((row, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2.5">
                    <div
                      className="w-8 h-8 rounded-full text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #1877F2, #0A3D91)' }}
                    >
                      {row.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white text-[12px] font-semibold truncate">{row.name}</div>
                      <div className="text-white/60 text-[10px] truncate">{row.role}</div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="w-20 h-1.5 bg-white/20 rounded-full">
                        <div className="h-1.5 rounded-full" style={{ width: row.match, background: row.color }} />
                      </div>
                      <span className="text-[12px] font-bold" style={{ color: row.color }}>{row.match}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute inset-0 bg-[#0B1F44] bg-opacity-60 rounded-2xl"></div>
                <button 
                  onClick={() => setShowVideo(true)}
                  className="w-[140px] h-[140px] bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-10"
                >
                  <FaPlay className="text-[#0A0A0A] text-[48px] ml-1" />
                </button>
              </div>
            </div>
          </div>

          {/* CTA below video */}
          <div className="text-center mt-10">
            <button
              className="inline-flex items-center gap-2 text-white font-semibold px-8 py-3.5 rounded-xl text-[15px] transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg"
              style={{ background: 'linear-gradient(90deg, #0A1628 0%, #1877F2 100%)' }}
              onClick={() => {
                window.location.href = 'https://futurejobs.ai/waitlist';
              }}
            >
              Start Hiring Free
              <FaArrowRight className="text-[13px]" />
            </button>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10">
          <button 
            onClick={() => setShowVideo(false)}
            className="absolute top-6 right-6 text-white text-4xl hover:text-gray-300 transition-colors"
          >
            &times;
          </button>
          <div className="w-full max-w-[1000px] aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
              title="GrabJobZ Product Tour"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}
