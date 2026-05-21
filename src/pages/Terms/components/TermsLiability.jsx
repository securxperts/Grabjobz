import React from "react";
import { FaRegTimesCircle, FaUserSlash, FaBalanceScale } from "react-icons/fa";

export const TermsLiability = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
    <div className="max-w-5xl mx-auto space-y-6">
      {/* THIRD-PARTY SERVICES */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div
            className="text-white p-3 rounded-xl shrink-0 self-start sm:self-auto"
            style={{
              background: "linear-gradient(135deg, #9333EA 0%, #7C3AED 100%)",
            }}
          >
            <FaRegTimesCircle size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            THIRD-PARTY SERVICES AND LINKS
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FAF5FF] border border-[#F3E8FF] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              17.1 The Platform may contain links to third-party websites, services, or content ("Third-Party Services").
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              17.2 No Endorsement: GrabJobZ does not endorse, control, or assume responsibility for any Third-Party Services, including their availability, accuracy, content, security, or privacy practices.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              17.3 Separate Terms: Your use of Third-Party Services is subject to their respective terms and conditions and privacy policies.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              17.4 No Liability: GrabJobZ shall not be liable for any losses, damages, or claims arising from your use of or reliance on Third-Party Services.
            </p>
          </div>
        </div>
      </div>

      {/* DISCLAIMER OF WARRANTIES */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#FB2C36] to-[#F6339A] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <FaUserSlash size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            DISCLAIMER OF WARRANTIES
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FEF2F2] border border-[#FFE2E2] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              18.1 "As Is" Basis: THE PLATFORM AND SERVICES ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              18.2 Disclaimer: TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, GRABJOBZ DISCLAIMS ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO:
                  <br />
              (a) IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT;
                <br />
              (b) WARRANTIES REGARDING THE ACCURACY, COMPLETENESS, RELIABILITY, OR AVAILABILITY OF THE PLATFORM;
                  <br />
              (c) WARRANTIES THAT THE PLATFORM WILL BE UNINTERRUPTED, ERROR-FREE, OR SECURE;
                  <br />
              (d) WARRANTIES REGARDING THE ACCURACY OR COMPLETENESS OF CANDIDATE DATA;
                  <br />
              (e) WARRANTIES REGARDING HIRING OUTCOMES, CANDIDATE RESPONSES, OR PLACEMENT SUCCESS.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              18.3 No Professional Advice: Content provided on the Platform does not constitute legal, financial, employment, or other professional advice. You should consult qualified professionals for specific advice.
            </p>
          </div>
        </div>
      </div>

      {/* LIMITATION OF LIABILITY */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#F0B100] to-[#FF6900] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <FaBalanceScale size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            LIMITATION OF LIABILITY
          </h2>
        </div>

        <div className="sm:ml-14">
          <div className="bg-[#FEFCE8] border border-[#FFF085] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              19.1 Exclusion of Damages: TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, GRABJOBZ, ITS DIRECTORS, OFFICERS, EMPLOYEES, AGENTS, AFFILIATES, AND LICENSORS SHALL NOT BE LIABLE FOR ANY:
                  <br />
              (a) Indirect, incidental, special, consequential, or punitive damages;
                  <br />
              (b) Loss of profits, revenue, business, or anticipated savings;
                  <br />
              (c) Loss of data or data corruption;
                  <br />
              (d) Loss of goodwill or reputation;
                  <br />
              (e) Hiring failures, recruitment costs, or missed opportunities;
                  <br />
              (f) Candidate misconduct, misrepresentation, or non-performance;
                  <br />
              (g) Third-party acts, omissions, or conduct;
                  <br />
              (h) Service interruptions, downtime, or technical failures;
                  <br />
              (i) Inaccuracies in Candidate Data or AI-generated outputs;
                  <br />
              arising out of or in connection with your use of the Platform, whether based on warranty, contract, tort (including negligence), strict liability, or any other legal theory, even if GrabJobZ has been advised of the possibility of such damages.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              19.2 Aggregate Cap: TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, GRABJOBZ'S TOTAL AGGREGATE LIABILITY FOR ALL CLAIMS ARISING OUT OF OR RELATED TO THESE TERMS OR YOUR USE OF THE PLATFORM SHALL NOT EXCEED THE TOTAL FEES PAID BY YOU TO GRABJOBZ IN THE THREE (3) MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO THE CLAIM.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              19.3 Essential Basis: YOU ACKNOWLEDGE THAT THE LIMITATIONS OF LIABILITY IN THIS SECTION ARE AN ESSENTIAL BASIS OF THE BARGAIN BETWEEN YOU AND GRABJOBZ AND THAT GRABJOBZ WOULD NOT PROVIDE THE PLATFORM WITHOUT SUCH LIMITATIONS.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              19.4 Statutory Rights: Nothing in these Terms shall exclude or limit liability that cannot be excluded or limited under applicable law, including liability for fraud, gross negligence, or wilful misconduct.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);



