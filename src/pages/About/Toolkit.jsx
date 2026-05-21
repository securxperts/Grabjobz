import React from "react";
import { BsBullseye } from "react-icons/bs";
import { FaBolt, FaChartLine, FaFilter, FaTools, FaBriefcase, FaUser, FaCogs, FaLink } from "react-icons/fa";
import { FiMessageSquare, FiBell, FiCalendar } from "react-icons/fi";
import { LuShield, LuVideo } from "react-icons/lu";
function Toolkit() {
  const features = [
    {
      id: 1,
      title: "AI Candidate Search Engine",
      description: "Instantly find top talent using AI-powered semantic search across multiple platforms",
      icon: <BsBullseye />,
      bgColor: "bg-blue-600",
    },
    {
      id: 2,
      title: "ATS Resume Builder",
      description: "Create ATS-optimized resumes that pass automated screening with smart formatting",
      icon: <FaBolt />,
      bgColor: "bg-green-500",
    },
    {
      id: 3,
      title: "Recruitment CRM",
      description: "Manage recruiter-candidate relationships and track every touchpoint in one place",
      icon: <FiMessageSquare />,
      bgColor: "bg-blue-500",
    },
    {
      id: 4,
      title: "Candidate Pipeline Management",
      description: "Visualize and move candidates through hiring stages with drag-and-drop simplicity",
      icon: <FaChartLine />,
      bgColor: "bg-red-600",
    },
    {
      id: 5,
      title: "AI Match Scoring",
      description: "Automatically rank candidates by job fit using intelligent skills and experience scoring",
      icon: <FiBell />,
      bgColor: "bg-pink-600",
    },
    {
      id: 6,
      title: "Interview Scheduling",
      description: "Eliminate back-and-forth by auto-syncing calendars and booking interviews instantly",
      icon: <LuShield />,
      bgColor: "bg-slate-600",
    },
    {
      id: 7,
      title: "Recruitment Analytics",
      description: "Track hiring metrics, time-to-fill, and team performance with real-time dashboards",
      icon: <FaFilter />,
      bgColor: "bg-blue-600",
    },
    {
      id: 8,
      title: "Smart Notifications",
      description: "Get contextual alerts on candidate activity, deadlines, and pipeline updates automatically",
      icon: <LuVideo />,
      bgColor: "bg-red-500",
    },
    {
      id: 9,
      title: "Outreach Automation",
      description: "Send personalized, multi-step candidate outreach sequences on autopilot",
      icon: <FiCalendar />,
      bgColor: "bg-teal-600",
    },
    {
      id: 10,
      title: "Employer Branding Tools",
      description: "Build a compelling company presence that attracts top candidates organically",
      icon: <FaTools />
      ,
      bgColor: "bg-purple-600",
    },
    {
      id: 11,
      title: "Job Posting Management",
      description: "Publish, manage, and optimize job listings across multiple boards from one dashboard",
      icon: <FaBriefcase />,
      bgColor: "bg-blue-500",
    },
    {
      id: 12,
      title: "Candidate Engagement Tools",
      description: "Keep candidates warm and informed throughout the hiring journey with targeted communication",
      icon: <FaUser />,
      bgColor: "bg-orange-500",
    },
    {
      id: 13,
      title: "Hiring Workflow Automation",
      description: "Automate repetitive hiring tasks, approvals, and handoffs to speed up every process",
      icon: <FaCogs />,
      bgColor: "bg-slate-600",
    },
    {
      id: 14,
      title: "ATS & CRM Integrations",
      description: "Seamlessly connect with your existing HR tools, ATS platforms, and CRM systems",
      icon: <FaLink />,
      bgColor: "bg-teal-600",
    },
  ];

  return (
    <section className="relative py-12 sm:py-12" style={{ background: 'linear-gradient(180deg, #F9FAFB 0%, #FFFFFF 100%)' }}>
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-8 text-center">
        <span className="inline-flex rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-[#0080FF] w-fit">
            COMPLETE TOOLKIT
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Everything You Need in One Platform
          </h2>
          <p className="text-gray-600 mt-4 text-sm md:text-base leading-relaxed">GrabJobZ provides an end-to-end recruitment ecosystem designed for recruiters, staffing agencies, HR teams, and job seekers.</p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
          {features.map((feature) => (
            <div
              key={feature.id}
            className="h-full rounded-xl bg-[#FFFFFF] p-6 shadow-sm ring-1 ring-slate-200 hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div
                className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl text-2xl font-bold text-white"
                style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}
              >
                {feature.icon}
              </div>
              <h3 className="mb-2 text-lg font-bold text-[#1E3A5F]">
                {feature.title}
              </h3>
            <p className="text-sm leading-relaxed text-[#4A5565]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Toolkit;
