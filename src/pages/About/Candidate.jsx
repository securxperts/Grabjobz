import React from 'react';
import { LuBrain } from "react-icons/lu";
import { MdOutlineInsights } from "react-icons/md";
import { FaRegFileAlt, FaRegCheckCircle, FaClipboardList, FaRegEye, FaBullhorn, FaRegBuilding } from "react-icons/fa";

export default function Candidate() {
  return (
    <section className="relative bg-white py-16 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-2 items-stretch">
          <div className="space-y-4 flex flex-col justify-center">
            <span className="inline-flex rounded-full bg-[#0080FF1A] px-4 py-2 text-sm font-semibold text-[#0080FF] w-fit">
              FOR CANDIDATES
            </span>
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Features That Boost Your Career
              </h2>
              <p className="mt-2 text-slate-600 text-lg">
                GrabJobZ empowers candidates with intelligent career tools designed to improve visibility, increase interview opportunities, and accelerate professional growth.
              </p>
            </div>
            <div className="space-y-4">
              {[
                {
                  title: "AI Career Matching",
                  desc: "Receive personalized job recommendations based on your skills, experience, and career goals.",
                  icon: <LuBrain className="h-7 w-7" />
                },
                {
                  title: "ATS Resume Builder",
                  desc: "Create recruiter-friendly resumes optimized for modern ATS screening systems.",
                  icon: <FaRegFileAlt className="h-7 w-7" />
                },
                {
                  title: "Verified Job Opportunities",
                  desc: "Apply only to genuine jobs from verified companies and trusted recruiters.",
                  icon: <MdOutlineInsights className="h-7 w-7" />
                },
                {
                  title: "Career Analytics Dashboard",
                  desc: "Track application performance, resume scores, and recruiter engagement metrics.",
                  icon: <FaRegCheckCircle className="h-7 w-7" />
                },
                {
                  title: "Interview Preparation Tools",
                  desc: "Access AI-generated interview questions and role-specific preparation guidance.",
                  icon: <FaClipboardList className="h-7 w-7" />
                },
                {
                  title: "Recruiter Visibility Optimization",
                  desc: "Increase profile discoverability and improve recruiter search rankings.",
                  icon: <FaRegEye className="h-7 w-7" />
                },
                {
                  title: "Smart Job Alerts",
                  desc: "Receive real-time notifications for relevant jobs matching your profile.",
                  icon: <FaBullhorn className="h-7 w-7" />
                },
                {
                  title: "Multi-Industry Opportunities",
                  desc: "Explore jobs across IT, healthcare, finance, engineering, marketing, Gulf hiring, and remote roles.",
                  icon: <FaRegBuilding className="h-7 w-7" />
                }
              ].map((feature, i) => (
                <div key={i} className="rounded-[24px] border border-slate-100 bg-slate-50 px-4 py-4 shadow-sm hover:bg-white hover:shadow-md transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl text-white group-hover:scale-110 transition-transform" style={{ background: 'linear-gradient(135deg, #1877F2 0%, #042C53 100%)' }}>
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{feature.title}</h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl lg:mx-0 flex flex-col h-full">
            <div className="absolute -right-6 -bottom-6 h-48 w-48 rounded-[48px] bg-blue-600/5 -z-10" />
            <div className="absolute -left-6 -top-6 h-48 w-48 rounded-[48px] bg-sky-600/5 -z-10" />
            <div className="overflow-hidden rounded-[40px] bg-slate-100 shadow-[0_40px_80px_rgba(15,23,42,0.1)] flex-1 h-full min-h-[600px]">
              <img
                src="/About/candidate.jpg"
                alt="Career feature illustration"
                className="h-full w-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
