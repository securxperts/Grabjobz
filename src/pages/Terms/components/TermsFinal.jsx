import React from "react";
import { FaBalanceScale } from "react-icons/fa";
import { FaRegCircleCheck } from "react-icons/fa6";
import { TbRefresh } from "react-icons/tb";
import { MdOutlineMail } from "react-icons/md";

export const TermsFinal = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pb-12">
    <div className="max-w-5xl mx-auto space-y-6">
      {/* ANTI-CIRCUMVENTION AND DATA PROTECTION PROVISIONS */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div
            className="text-white p-3 rounded-xl shrink-0 self-start sm:self-auto"
            style={{
              background: "linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)",
            }}
          >
            <FaBalanceScale size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            ANTI-CIRCUMVENTION AND DATA PROTECTION PROVISIONS
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FEF2F2] border border-[#FFE2E2] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              27.1 Data Source Protection: Users acknowledge that Candidate Data, sourcing methodologies, metadata structures, database architectures, and search algorithms are confidential proprietary assets of GrabJobZ. Unauthorised access, copying, or exploitation of these assets is strictly prohibited.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              27.2 Anti-Circumvention: Users shall not:
                  <br />
              (a) Bypass, disable, or circumvent credit systems, usage limits, or access controls;
                  <br />
              (b) Manually or programmatically recreate, replicate, or duplicate database contents or workflows;
                  <br />
              (c) Use multiple accounts or identities to circumvent usage restrictions;
                  <br />
              (d) Exploit technical vulnerabilities or loopholes to obtain unauthorised access.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              27.3 Competitive Use Restriction: Platform access and data obtained through the Platform may not be used to develop, train, or benchmark competing products, services, AI systems, or databases.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              27.4 Audit Rights: GrabJobZ reserves the right to monitor, audit, and investigate:
                  <br />
              (a) Usage patterns and access logs;
                  <br />
              (b) Suspected scraping, automation, or abuse;
                  <br />
              (c) Unusual export volumes or access patterns;
                  <br />
              (d) Compliance with these Terms.
                  <br />
              Users agree to cooperate with reasonable audit requests.
            </p>
          </div>
        </div>
      </div>

      {/* MODIFICATIONS TO TERMS */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-[linear-gradient(135deg,#615FFF_0%,#AD46FF_100%)] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <TbRefresh size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
           MODIFICATIONS TO TERMS
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#EEF2FF] border border-[#E0E7FF] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              28.1 Right to Modify: GrabJobZ reserves the right to modify, amend, or update these Terms at any time at its sole discretion.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              28.2 Notice of Changes: Material changes will be communicated by:
                  <br />
              (a) Posting the updated Terms on the Platform;
                  <br />
              (b) Updating the "Last Updated" date;
                  <br />
              (c) Email notification where feasible for material changes.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              28.3 Acceptance of Changes: Your continued use of the Platform after the effective date of updated Terms constitutes acceptance of the modified Terms. If you do not agree to the updated Terms, you must discontinue use of the Platform.
            </p>
                <br />
          </div>
        </div>
      </div>

      {/* CONTACT / QUESTIONS */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-[linear-gradient(135deg,#0080FF_0%,#087BF3_7.14%,#0E76E7_14.29%,#1371DB_21.43%,#166BCF_28.57%,#1866C3_35.71%,#1A61B7_42.86%,#1C5CAC_50%,#1D57A0_57.14%,#1E5295_64.29%,#1E4D8A_71.43%,#1E497F_78.57%,#1E4474_85.71%,#1E3F69_92.86%,#1E3A5F_100%)] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <MdOutlineMail size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
          CONTACT INFORMATION
          </h2>
        </div>
        <div className="sm:ml-14">
          <div className="bg-[linear-gradient(135deg,rgba(0,128,255,0.05)_0%,rgba(30,58,95,0.05)_100%)] border border-[#0080FF33] rounded-2xl p-5 sm:p-6 md:p-8">
            <p className="text-sm sm:text-base mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              For any questions, concerns, or communications regarding these Terms, please contact:
            </p>
            <div className="mt-4 space-y-6">
              <div className="text-[#1E3A5F] font-semibold text-sm sm:text-base">
                Legal Team – GrabJobZ<br/>
                SecurXpert Technologies Pvt. Ltd.
              </div>
              <div className="text-[#1E3A5F] font-semibold text-sm sm:text-base">
                Email: <a href="mailto:info@grabjobz.com" className="text-blue-600 hover:text-blue-700 underline transition-colors">info@grabjobz.com</a>
              </div>
              <div className="text-[#1E3A5F] font-semibold text-sm sm:text-base">
                Phone: <span className="text-[#4A5565] font-normal text-sm sm:text-base" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>+91 79932 56679</span>
              </div>
              <div className="text-[#1E3A5F] font-semibold text-sm sm:text-base">
                Address: <span className="text-[#4A5565] font-normal text-sm sm:text-base" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}> Hyderabad, Telangana, India</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACKNOWLEDGEMENT */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-[linear-gradient(135deg,#0080FF_0%,#1E3A5F_100%)] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <FaRegCircleCheck size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            ACKNOWLEDGEMENT
          </h2>
        </div>
        <div className="sm:ml-14">
          <div className="bg-[linear-gradient(135deg,rgba(0,128,255,0.1)_0%,rgba(30,58,95,0.1)_100%)] border border-[#0080FF33] rounded-2xl p-5 sm:p-6 md:p-8">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              BY ACCESSING OR USING THE PLATFORM, YOU ACKNOWLEDGE THAT YOU HAVE READ, UNDERSTOOD, AND AGREE TO BE BOUND BY THESE TERMS OF SERVICE, THE PRIVACY POLICY, AND THE COOKIE POLICY.
            </p>
            <p className="text-sm sm:text-base leading-relaxed font-semibold" style={{  fontWeight: 600, color: '#1E3A5F' }}>
              IF YOU DO NOT AGREE TO THESE TERMS, YOU MUST IMMEDIATELY DISCONTINUE USE OF THE PLATFORM.
            </p>
            <p className="text-sm sm:text-base leading-relaxed mt-4 pt-4 border-t border-[#0080FF33]" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              © 2026 GrabJobZ – SecurXpert Technologies Pvt. Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);



