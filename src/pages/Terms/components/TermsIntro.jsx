import React from "react";
import { FiFileText } from "react-icons/fi";
import { PiNotebookBold } from "react-icons/pi";
import { FaRegCircleCheck } from "react-icons/fa6";
import { GoDotFill } from "react-icons/go";

export const TermsIntro = () => (
  <>
    {/* HEADER WITH GRADIENT BACKGROUND */}
    <div className="w-full pt-28 pb-8 sm:pt-32 sm:pb-12 lg:pt-40 lg:pb-16" style={{ background: "linear-gradient(135deg, rgba(0, 128, 255, 0.05) 0%, rgba(239, 246, 255, 0.5) 50%, #FFFFFF 100%)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-[#1E3A5F] mb-6 tracking-tight">
            GRABJOBZ TERMS OF SERVICE
          </h1>
          <p className="text-[#4A5565] text-lg sm:text-xl font-inter mb-6"> 
            GrabJobZ – A Product of SecurXpert Technologies Pvt. Ltd.
          </p>
          <p className="text-[#4A5565] font-inter text-sm sm:text-base">
            Effective Date: 15 May 2026 | Last Updated: 15 May 2026
          </p>
        </div>
      </div>
    </div>
    
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-0 pb-6 sm:pb-8 space-y-6">
      <div className="max-w-5xl mx-auto space-y-6" >

        {/* INTRODUCTION SECTION */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
            <div
              className="text-white p-3 rounded-xl shrink-0 self-start sm:self-auto"
              style={{
                background:
                  "linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)",
              }}
            >
              <FiFileText size={18} />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
              INTRODUCTION
            </h2>
          </div>

          <div className="sm:ml-14 space-y-6">
            <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-5 sm:p-6">
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                 These Terms of Service ("Terms") constitute a legally binding agreement between you ("User", "you", "your") and SecurXpert Technologies Pvt. Ltd. ("GrabJobZ", "Company", "we", "us", "our"), a company incorporated under the Companies Act, 2013, having its registered office in Hyderabad, Telangana, India
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
These Terms govern your access to and use of the GrabJobZ platform, website, applications, APIs, and all related services (collectively, the "Platform").
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
By accessing, browsing, registering on, or using the Platform, you acknowledge that you have read, understood, and agree to be bound by these Terms, along with our Privacy Policy and Cookie Policy, which are incorporated herein by reference.
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
If you do not agree to these Terms, you must not access or use the Platform.
              </p>
            </div>
          </div>
        </div>

        {/* DEFINITIONS */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
            <div
              className="text-white p-3 rounded-xl shrink-0 self-start sm:self-auto"
              style={{
                background: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",
              }}
            >
              <PiNotebookBold size={18} />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
               DEFINITIONS
            </h2>
          </div>

          <div className="sm:ml-14 space-y-6">
            <div className="bg-[#EEF2FF] border border-[#E0E7FF] rounded-xl p-5 sm:p-6">
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                For the purposes of these Terms:
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6 flex items-start gap-2" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                <GoDotFill className="text-[#6366F1] mt-2 shrink-0" size={8} />
                <span>"Candidate Data" means any personal or professional information relating to job seekers, including resumes, contact details, employment history, skills, and preferences.</span>
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6 flex items-start gap-2" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                <GoDotFill className="text-[#6366F1] mt-2 shrink-0" size={8} />
                <span>"Content" means any text, graphics, images, logos, software, data, and other materials available on or through the Platform.</span>
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6 flex items-start gap-2" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                <GoDotFill className="text-[#6366F1] mt-2 shrink-0" size={8} />
                <span>"Credits" means the prepaid units of usage entitlement purchased by Users to access specific features or services on the Platform.</span>
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6 flex items-start gap-2" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                <GoDotFill className="text-[#6366F1] mt-2 shrink-0" size={8} />
                <span>"Employer" means any individual, company, or entity using the Platform to source, recruit, or hire candidates.</span>
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6 flex items-start gap-2" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                <GoDotFill className="text-[#6366F1] mt-2 shrink-0" size={8} />
                <span>"Intellectual Property Rights" means all patents, copyrights, trademarks, trade secrets, database rights, design rights, and all other intellectual property rights, whether registered or unregistered.</span>
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6 flex items-start gap-2" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                <GoDotFill className="text-[#6366F1] mt-2 shrink-0" size={8} />
                <span>"Personal Data" has the meaning ascribed under the Digital Personal Data Protection Act, 2023 (India) and the General Data Protection Regulation (EU) 2016/679 ("GDPR"), as applicable.</span>
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6 flex items-start gap-2" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                <GoDotFill className="text-[#6366F1] mt-2 shrink-0" size={8} />
                <span>• "Services" means all features, tools, and functionalities provided through the Platform, including candidate sourcing, search intelligence, talent discovery, resume database access, contact reveal systems, hiring workflow tools, candidate export tools, and communication tools.</span>
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6 flex items-start gap-2" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                <GoDotFill className="text-[#6366F1] mt-2 shrink-0" size={8} />
                <span>"User" means any individual or entity accessing or using the Platform, including job seekers, recruiters, employers, staffing agencies, and corporate users.</span>
              </p>
            </div>
          </div>
        </div>

        {/* NATURE OF PLATFORM SECTION */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
            <div
              className="text-white p-3 rounded-xl shrink-0 self-start sm:self-auto"
              style={{
                background: "linear-gradient(135deg, #AD46FF 0%, #F6339A 100%)",
              }}
            >
              <FaRegCircleCheck size={18} />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
              NATURE OF THE PLATFORM
            </h2>
          </div>

          <div className="sm:ml-14 space-y-6">
            <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-5 sm:p-6">
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                2.1 GrabJobZ is an AI-powered recruitment intelligence and candidate sourcing platform designed to assist employers, recruiters, and staffing agencies in identifying and connecting with potential candidates.
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                2.2 GrabJobZ is not an employer, employment agency, staffing agency, or recruitment consultant. We do not guarantee employment, interviews, hiring outcomes, candidate availability, candidate response, or suitability of any candidate for any position.
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                2.3 All hiring decisions, candidate evaluations, and employment-related determinations are made solely by the Users of the Platform. GrabJobZ bears no responsibility for such decisions.
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                2.4 The Platform utilises automated systems, including artificial intelligence and machine learning algorithms, to provide search rankings, candidate recommendations, and match scores. These are algorithmic estimations only and should not be solely relied upon for hiring decisions .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);



