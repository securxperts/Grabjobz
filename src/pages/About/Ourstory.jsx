import React from 'react';
import { FiCheck } from 'react-icons/fi';

export default function Ourstory() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[50%_50%] items-stretch">
          <div className="space-y-4 flex flex-col justify-center ">
          <span className="inline-flex rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-[#0080FF] w-fit">
              Our Story
            </span>

            <h2 className="text-3xl font-bold text-[#1E3A5F]  sm:text-4xl">
              Transforming Recruitment Through AI Innovation
            </h2>

            <div className="space-y-6 text-[15px] md:text-[17px] leading-relaxed text-[#4A5565] text-justify">
              <p>
                Recruitment has evolved, but traditional hiring methods still remain slow, manual, and inefficient. Recruiters spend countless hours sourcing candidates, screening resumes, and managing disconnected hiring tools, while candidates struggle to get noticed despite having the right skills and experience.
              </p>
              <p className="font-bold text-[#1E3A5F]">
                GrabJobZ was created to solve this problem
              </p>
              <p>
                Our vision was simple: build a modern AI-powered recruitment platform that helps recruiters hire qualified talent faster while helping candidates discover meaningful career opportunities without unnecessary barriers.
              </p>
              <p>
                We combined advanced AI candidate matching, ATS resume optimization, recruitment automation, and verified hiring networks into one powerful hiring ecosystem designed for today’s digital workforce.
              </p>
              <p>
                Today, GrabJobZ supports recruiters, staffing agencies, startups, enterprises, and job seekers across multiple industries including IT, healthcare, finance, engineering, remote hiring, and executive recruitment.
              </p>

              <div className="pt-1 space-y-4">
                <p className="font-bold text-[#042C53]">By Leveraging Artificial Intelligence, Machine Learning, Recruitment Analytics, and Smart Automation, GrabJobZ Delivers:</p>
                <ul className="space-y-3">
                  {[
                    "Faster hiring cycles",
                    "Better-quality candidate matches",
                    "Higher recruiter productivity",
                    "Improved job visibility for candidates",
                    "Smarter recruitment decisions"
                  ].map((point, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-sky-100 flex items-center justify-center">
                        <FiCheck className="text-sky-600 text-[10px]" />
                      </div>
                      <span className="text-slate-700 font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 font-bold text-sky-600 italic">Our mission is to redefine how the world hires and gets hired.</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl sm:max-w-none lg:mx-0 flex flex-col h-full">
            <div className="absolute -right-6 -bottom-6 h-45 w-48 rounded-[48px] bg-sky-600/10 -z-10" />
            <div className="absolute -left-6 -top-15 h-48 w-48 rounded-[48px] bg-blue-600/10 -z-10" />
            <div className="overflow-hidden rounded-[40px] border border-slate-200 bg-slate-100 shadow-[0_40px_80px_rgba(15,23,42,0.1)] flex-1 h-full min-h-[500px]">
              <img
                src="/About/ours.png"
                alt="Team collaborating around a table"
                className="h-full w-full  object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
