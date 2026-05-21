import React from "react";

export default function Hero() {
  return (
    <section 
      className="relative overflow-hidden pt-10 pb-16 sm:pt-12 sm:pb-20"
      style={{ background: 'linear-gradient(135deg, rgba(0, 128, 255, 0.5), rgba(239, 246, 255, 0.5) 60%, #FFFFFF 90%)' }}
    >
      <div className="absolute -left-24 top-6 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
      <div className="absolute right-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-blue-300/20 blur-3xl" />

      <div className="mx-auto max-w-[1280px] py-14 px-6 sm:px-10 lg:px-6">
        <div className="mt-8 text-center sm:mt-10">
          <h1 className="text-4xl py-6 font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            AI-Powered Recruitment Platform<span className="text-sky-600 ml-3">for</span> <span className="text-sky-600 ml-6">Smarter Hiring & Faster Career Growth</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
           GrabJobZ helps recruiters hire top talent faster and enables candidates to discover better career opportunities using AI-powered recruitment, ATS resume optimization, and smart hiring automation.
          </p>
           <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
          One intelligent platform for recruiters, staffing agencies, employers, and job seekers to connect, hire, and grow faster.
          </p>
        </div>
      </div>
    </section>
  );
}
