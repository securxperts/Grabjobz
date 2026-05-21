import React from 'react';
import { FiCheck } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export default function Cta() {
  const navigate = useNavigate();
  return (
    <section
      className="relative overflow-hidden px-8 pt-28 pb-20 sm:px-10 sm:py-24"
      style={{ background: 'linear-gradient(135deg, #1E3A5F 0%, #1E4474 7.14%, #1E4D8A 14.29%, #1D57A0 21.43%, #1A61B7 28.57%, #166BCF 35.71%, #0E76E7 42.86%, #0080FF 50%, #0E76E7 57.14%, #166BCF 64.29%, #1A61B7 71.43%, #1D57A0 78.57%, #1E4D8A 85.71%, #1E4474 92.86%, #1E3A5F 100%)' }}
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full border border-white/20 bg-white/10 blur-3xl" />
        <div className="absolute left-10 bottom-10 h-[420px] w-[420px] rounded-full border border-white/15 bg-white/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-[1200px] flex-col items-center text-center">
        <h2 className="text-5xl font-extrabold tracking-tight text-white">
          EXPERIENCE ALL FEATURES TODAY
        </h2>
        <h5 className="mx-auto mt-5 max-w-4xl text-base text-sky-50 sm:text-lg">
          Start Using GrabJobZ’s Powerful Features to Transform Your Recruitment Journey
        </h5>
        <p className='mt-4 text-sky-50/90 text-base leading-relaxed'>
          Whether you're a recruiter searching for top-performing talent or a candidate looking for better career opportunities, GrabJobZ gives you the AI-powered tools needed to succeed in today’s competitive hiring market.
        </p>

        <div className="mt-10 max-w-4xl mx-auto">
          <h4 className="text-2xl font-bold text-white mb-8">With GrabJobZ You Can:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
            {[
              "Hire faster with AI automation",
              "Build ATS-optimized resumes",
              "Source verified candidates",
              "Improve hiring efficiency",
              "Increase interview opportunities",
              "Automate recruitment workflows",
              "Scale hiring operations globally"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 hover:bg-white/20 transition-all group">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FiCheck className="text-blue-700 text-[10px]" />
                </div>
                <span className="text-white font-inter font-semibold text-sm tracking-tight">{point}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button 
            onClick={() => window.location.href = 'https://futurejobs.ai/waitlist'}
            className="min-w-[220px] inline-flex items-center justify-center rounded-2xl bg-white px-6 py-4 text-base font-semibold text-blue-700 shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Get Started Free
          </button>
          <button 
            onClick={() => navigate('/contact')}
            className="min-w-[220px] inline-flex items-center justify-center rounded-2xl border border-white/90 bg-transparent px-6 py-4 text-base font-semibold text-white shadow-lg shadow-white/5 transition hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-xl"
          >
            Book a Live Demo
          </button>
        </div>

        <p className="mt-10 text-sm text-slate-200/80">
          No credit card required • Free trial available
        </p>
      </div>
    </section>
  );
}