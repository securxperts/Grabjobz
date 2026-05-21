import React from 'react';
import { motion } from 'framer-motion';
import {
  FiCheck, FiSearch, FiMessageSquare,
  FiSend, FiShield, FiFileText, FiArrowRight
} from 'react-icons/fi';
import { LuBrain, LuShieldCheck } from "react-icons/lu";
import { FaChartBar } from "react-icons/fa";

const Ai = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Header Section */}
      <section className="pt-16 pb-16 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-flex rounded-full bg-[#0080FF1A] px-4 py-2 text-sm font-semibold text-[#0080FF] w-fit mb-2">
            SMART AI FEATURES
          </span>
          <h1 className="text-5xl  font-bold text-[#042C53] leading-none mb-4">
            Intelligent Recruitment Features Built for Modern Hiring
          </h1>
          <p className="text-lg text-[#4A5565] font-medium max-w-2xl mx-auto leading-relaxed">
            GrabJobZ combines AI-powered recruitment technology, candidate intelligence, ATS optimization, and smart automation tools into one scalable hiring platform.
          </p>
        </motion.div>
      </section>

      {/* Main Feature Cards */}
      <section className="py-0 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: AI-Powered Matching */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#F3F8FF] to-[#FFFFFF] rounded-[32px] p-10 border border-blue-50 shadow-[0_20px_60px_rgba(0,0,0,0.03)]"
          >
            <div className="flex items-center gap-6 mb-8">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                <LuBrain className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-black text-[#042C53]">AI Candidate Matching</h3>
            </div>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">Our advanced AI matches talent faster by analyzing millions of data points across skills and experience.</p>

            <div className="mb-8">
              <h4 className="text-md font-inter font-semibold text-[#1074E2]   mb-4">Features Included</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Skills and experience relevance",
                  "Industry alignment",
                  "Career trajectory and seniority",
                  "Hiring intent and availability",
                  "Behavioral and role-fit indicators"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-inter font-semibold text-[#042C53] bg-white border border-blue-50 p-2.5 rounded-xl shadow-sm">
                    <FiCheck className="text-[#1877F2] flex-shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-md font-inter font-semibold text-[#1074E2]  mb-4">Key Benefits:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Faster candidate discovery", "Higher-quality shortlists",
                  "Reduced manual screening", "Improved hiring accuracy","Better recruiter efficiency"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-inter font-semibold text-[#042C53] bg-white border border-green-50 p-2.5 rounded-xl shadow-sm">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                      <FiCheck className="text-white text-[10px]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Card 2: ATS Resume Optimization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#FFF5FF] to-[#FFFFFF] rounded-[32px] p-10 border border-pink-50 shadow-[0_20px_60px_rgba(0,0,0,0.03)]"
          >
            <div className="flex items-center gap-6 mb-8">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                <FiFileText className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-black text-[#042C53]">ATS Resume Optimization</h3>
            </div>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">Help candidates create ATS-friendly resumes that rank higher in Applicant Tracking Systems and improve recruiter visibility.</p>

            <div className="mb-8">
              <h4 className="text-md font-inter font-semibold text-[#1074E2]  mb-4">Features Include:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "AI keyword extraction from job descriptions", "Real-time ATS score analysis",
                  "Resume optimization recommendations", "ATS-compatible formatting",
                  "Industry-specific resume templates", "One-click resume customization"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-inter font-semibold text-[#042C53] bg-white border border-pink-50 p-2.5 rounded-xl shadow-sm">
                    <FiCheck className="text-pink-600 flex-shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-md font-inter font-semibold text-pink-600   mb-4">Benefits:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Improved application success rates", "Better recruiter visibility",
                  "Higher interview conversion rates", "Optimized resume performance"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-inter font-semibold text-[#042C53] bg-white border border-green-50 p-2.5 rounded-xl shadow-sm">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                      <FiCheck className="text-white text-[10px]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Sections with UI Mocks */}
      <section className="py-16 px-6 space-y-20">

        {/* Smart AI Search */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                <FiSearch className="text-white text-2xl" />
              </div>
              <h2 className="text-3xl md:text-3xl font-black text-[#042C53]">Smart AI Search</h2>
            </div>
            <p className="text-gray-500 text-lg  leading-relaxed max-w-lg mb-4">
             Find top talent instantly using intelligent search powered by natural language processing and semantic matching.
            </p>
             <div className="mb-2">
              <h4 className="text-md font-inter font-semibold text-[#1074E2]  mb-4">Features:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Boolean search support", "Natural language candidate search",
                  "AI-powered skill recognition", "Smart filtering and ranking",
                  "Multi-industry candidate discovery", "Predictive candidate recommendations"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-md font-inter font-medium text-[#042C53] bg-white border border-gray-100 p-2.5 rounded-xl shadow-sm">
                    <FiCheck className="text-blue-500 flex-shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-2xl space-y-4"
          >
            <div className="bg-blue-50/50 p-4 rounded-xl flex items-center gap-3 border border-blue-100/50">
              <FiSearch className="text-blue-600" />
              <span className="text-gray-400 text-xs">Search Roles, Keywords or Skill categories...</span>
            </div>
            {["React", "TypeScript", "Node.js", "GraphQL"].map((skill, i) => (
              <div key={i} className="flex items-center justify-between bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                <span className="text-md font-medium text-[#042C53]">{skill}</span>
                <span className="text-[12px] font-black text-[#1877F2] bg-blue-50 px-3 py-1 rounded-full font-semibold tracking-tighter">Match</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* AI Recruitment Assistant */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:order-2"
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                <FiMessageSquare className="text-white text-2xl" />
              </div>
              <h2 className="text-3xl md:text-3xl font-black text-[#042C53]">AI Recruitment Assistant</h2>
            </div>
            <p className="text-gray-500 text-lg  max-w-lg mb-4">
            A conversational AI hiring assistant that helps recruiters source talent, build shortlists, and optimize recruitment workflows.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <h4 className="text-md font-inter font-semibold text-pink-600  mb-2 col-span-full">What It Can Do:</h4>
              {[ "Generate candidate shortlists instantly", "Recommend ideal candidate profiles",
                  "Answer recruitment queriess", "Suggest hiring strategies",
                  "Automate repetitive recruitment tasks", "Improve sourcing efficiency"].map((point, i) => (
                <li key={i} className="flex items-center gap-2 text-sm font-inter font-semibold text-[#042C53] bg-blue-50/50 border border-blue-100 p-2.5 rounded-xl shadow-sm">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                    <FiCheck className="text-white text-[10px]" />
                  </div>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-2xl space-y-6"
          >
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0" />
              <div className="bg-blue-50 p-4 rounded-2xl rounded-tl-none">
                <p className="text-sm font-bold text-[#042C53]">Find me senior engineers with React & Node.js experience</p>
              </div>
            </div>
            <div className="flex gap-4 items-start flex-row-reverse">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex-shrink-0 flex items-center justify-center">
                <FiMessageSquare className="text-blue-600 text-sm" />
              </div>
              <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tr-none shadow-sm max-w-[80%]">
                <p className="text-xs text-gray-600">I've found 247 matches. Here are the top 5 based on relevance...</p>
                <div className="flex gap-1 mt-2">
                  <div className="w-1 h-1 bg-blue-300 rounded-full animate-bounce" />
                  <div className="w-1 h-1 bg-blue-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1 h-1 bg-blue-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recruitment Analytics Dashboard */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pb-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                <FaChartBar className="text-white text-2xl" />
              </div>
              <h2 className="text-3xl md:text-3xl font-black text-[#042C53]">Recruitment Analytics Dashboard</h2>
            </div>
            <p className="text-gray-500 text-lg  leading-relaxed max-w-lg mb-8">
              Track, measure, and optimize recruitment performance using real-time hiring analytics.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <h4 className="text-md font-inter font-semibold text-pink-600  mb-4 col-span-full">Dashboard Insights:</h4>
              {["Candidate pipeline tracking", "Hiring conversion metrics", "Recruiter productivity reports","Outreach performance analytics","Time-to-hire monitoring", "Recruitment ROI tracking"].map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-inter font-semibold text-[#042C53] bg-white border border-gray-100 p-2.5 rounded-xl shadow-sm">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                    <FiCheck className="text-white text-[10px]" />
                  </div>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4">
                <p className="text-3xl font-bold text-[#0D47FF]">-60%</p>
                <p className="text-[13px] font-medium text-[#021B5BB2] ">Time-to-Hire</p>
              </div>
              <div className="p-4">
                <p className="text-3xl font-bold text-[#0D47FF]">+85%</p>
                <p className="text-[13px] font-medium text-[#021B5BB2] ">Interview Rate</p>
              </div>
              <div className="p-4">
                <p className="text-3xl font-bold text-[#0D47FF]">24</p>
                <p className="text-[13px] font-medium text-[#021B5BB2] ">Active Pipelines</p>
              </div>
              <div className="p-4">
                <p className="text-3xl font-bold text-[#0D47FF]">142</p>
                <p className="text-[13px] font-medium text-[#021B5BB2] ">Matches Today</p>
              </div>
            </div>
            <div className="flex items-end gap-1.5 h-16">
              {[20, 50, 30, 80, 40, 60, 35, 90, 55, 75, 45, 85, 50, 70].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  className="flex-1 rounded-t-sm"
                  style={{ background: 'linear-gradient(180deg, #156ED6 0%, #1E4677 100%)' }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Automated Outreach & Engagement */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pb-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:order-2"
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                <FiSend className="text-white text-2xl" />
              </div>
              <h2 className="text-3xl md:text-3xl font-black lg:text-nowrap text-[#042C53]">Automated Outreach & Engagement</h2>
            </div>
            <p className="text-gray-500 text-lg  leading-relaxed max-w-lg mb-8">
              Engage candidates faster using AI-powered communication and workflow automation.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <h4 className="text-md font-inter font-semibold text-pink-600  mb-4 col-span-full">Automation Features:</h4>
              {["Personalized recruiter messaging", "Multi-channel outreach", "Automated follow-ups","Interview scheduling","Candidate engagement tracking","Smart response monitoring"].map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-inter font-semibold text-[#042C53] bg-white border border-gray-100 p-2.5 rounded-xl shadow-sm">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                    <FiCheck className="text-white text-[10px]" />
                  </div>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-2xl space-y-4"
          >
            {[
              { label: "EMAIL", status: "Sent", color: "bg-gray-100" },
              { label: "LINKEDIN", status: "Opened", color: "bg-blue-100" },
              { label: "SMS", status: "Replied", color: "bg-green-100" }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                    <FiSend className="text-lg" />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-gray-400 ">{item.label}</p>
                    <p className="text-[13px] font-medium text-[#042C53]">2 min ago</p>
                  </div>
                </div>
                <span className={`text-[10px] font-black px-4 py-1.5 rounded-full ${item.color} text-[#042C53]`}>{item.status}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Verified Talent Database */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pb-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                <LuShieldCheck className="text-white text-2xl" />
              </div>
              <h2 className="text-3xl md:text-3xl font-black text-[#042C53]">Verified Talent Database</h2>
            </div>
            <p className="text-gray-500 text-lg leading-relaxed max-w-lg mb-3">
              Access a trusted database of verified candidates and genuine recruiters.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <h4 className="text-md font-inter font-semibold text-pink-600  mb-2 col-span-full">Verification Includes:</h4>
              {["Work history validation", "Contact verification", "Skill verification", "Duplicate profile removal","Fraud detection systems", "Quality profile scoring"].map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-inter font-semibold text-[#042C53] bg-white border border-gray-100 p-2.5 rounded-xl shadow-sm">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                    <FiCheck className="text-white text-[10px]" />
                  </div>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-2xl flex flex-col items-center"
          >
            <div className="w-24 h-24 rounded-full border-4 border-blue-50 flex items-center justify-center mb-8 relative">
              <LuShieldCheck className="text-blue-600 text-4xl" />
              <div className="absolute inset-0 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
            </div>
            <div className="grid grid-cols-2 gap-4 w-full">
              {[
                { label: "Work History", val: "Verified", color: "text-green-600" },
                { label: "Skills", val: "Verified", color: "text-green-600" },
                { label: "Contact", val: "Verified", color: "text-green-600" },
                { label: "Identity", val: "Verified", color: "text-green-600" }
              ].map((item, i) => (
                <div key={i} className=" p-3 rounded-xl text-center">
                  <p className="text-[12px] font-black text-gray-400 mb-1">{item.val}</p>
                  <p className={`text-[12px] font-black ${item.color}`}>{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </section>

      
    </div>
  );
};

export default Ai;
