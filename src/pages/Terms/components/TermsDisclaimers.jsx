import React from "react";
import { FaFileAlt, FaBalanceScale } from "react-icons/fa";

export const TermsDisclaimers = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
    <div className="max-w-5xl mx-auto space-y-6">
      {/* CANDIDATE DATA DISCLAIMER */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-[linear-gradient(135deg,#0080FF_0%,#1E3A5F_100%)] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <FaFileAlt size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
              CANDIDATE DATA DISCLAIMER
          </h2>
        </div>

        <div className="sm:ml-14">
          <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              10.1 Data Sources: Candidate Data available on the Platform may be derived from various sources, including but not limited to:
                 <br />
              (a) Public professional sources and databases;
                 <br />
              (b) User submissions and uploads;
                 <br />
              (c) Partner networks and data enrichment vendors;
                 <br />
              (d) Publicly available information;
                 <br />
              (e) Inferred data based on available information.
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              10.2 No Guarantees: GrabJobZ does not guarantee and makes no representations or warranties regarding:
                 <br />
              (a) Accuracy, completeness, or currency of Candidate Data;
                 <br />
              (b) Availability or reachability of candidates;
                 <br />
              (c) Deliverability of email addresses or validity of phone numbers;
                 <br />
              (d) Candidate's willingness to respond or engage;
                 <br />
              (e) Candidate's employment eligibility, qualifications, or suitability;
                 <br />
              (a) Authenticity of candidate-provided information.
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              10.3 Independent Verification: Users are solely responsible for independently verifying all Candidate Data before relying upon or acting on such information.
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              10.4 No Employment Guarantee: GrabJobZ does not guarantee employment outcomes, interviews, hiring decisions, candidate responses, or successful placements.
            </p>
          </div>
        </div>
      </div>

      {/* AI DISCLAIMER */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div
            className="text-white p-3 rounded-xl shrink-0 self-start sm:self-auto"
            style={{
              background: "linear-gradient(135deg, #2B7FFF 0%, #615FFF 100%)",
            }}
          >
            <FaBalanceScale size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            AI AND AUTOMATED SYSTEMS DISCLAIMER
          </h2>
        </div>

        <div className="sm:ml-14">
          <div className="bg-[#EEF2FF] border border-[#E0E7FF] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              11.1 AI-Assisted Features: The Platform utilises artificial intelligence, machine learning, and automated systems to provide features including but not limited to:
              <br />
              (a) Search rankings and relevance scoring;
                <br />
              (b) Candidate recommendations and suggestions;
                <br />
              (c) Match scores and compatibility assessments;
                <br />
              (d) Automated communications and workflows.
            </p>
              <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              11.2 Nature of AI Outputs: AI-generated outputs, recommendations, scores, and rankings are:
                <br />
              (a) Algorithmic estimations based on available data;
<br />
              (b) Probabilistic in nature and may contain errors or inaccuracies;
                <br />
              (c) Subject to biases inherent in training data and algorithms;
                <br />
              (d) Not a substitute for human judgment and review.
            </p>
              <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              11.3 Human Oversight: Users are solely responsible for:
                <br />
              (a) Reviewing and verifying all AI-generated outputs before relying upon them;
                <br />
              (b) Making independent decisions regarding candidates;
                <br />
              (c) Ensuring that automated systems are not the sole basis for decisions significantly affecting individuals, in compliance with GDPR Article 22 where applicable.
            </p>
              <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              11.4 No Liability for AI Outputs: GrabJobZ disclaims all liability for decisions made based on AI-assisted features, including hiring decisions, candidate rejections, or any adverse outcomes.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);



