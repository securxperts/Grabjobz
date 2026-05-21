import React from "react";
import { FaUserSlash, FaBalanceScale } from "react-icons/fa";
import { BsFillPersonXFill } from "react-icons/bs";

export const TermsLegal = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
    <div className="max-w-5xl mx-auto space-y-6">
      {/* INDEMNIFICATION */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#AD46FF] to-[#F6339A] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <FaUserSlash size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            INDEMNIFICATION
          </h2>
        </div>

        <div className="sm:ml-14">
          <div className="bg-[#FEF2F2] border border-[#FFE2E2] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              20.1 Your Indemnification Obligation: You agree to indemnify, defend, and hold harmless GrabJobZ, its parent company SecurXpert Technologies Pvt. Ltd., and their respective directors, officers, employees, agents, affiliates, successors, and assigns from and against any and all claims, demands, actions, liabilities, damages, losses, costs, and expenses (including reasonable legal fees) arising out of or relating to:
                  <br />
              (a) Your use of the Platform or Services;
                  <br />
              (b) Your breach of these Terms or any applicable law;
                  <br />
              (c) Your violation of any third-party rights, including Intellectual Property Rights or privacy rights;
                  <br />
              (d) Misuse of Candidate Data or Personal Data;
                  <br />
              (e) Unlawful discrimination in recruitment or hiring;
                  <br />
              (f) Spam, harassment, or unsolicited communications sent through the Platform;
                  <br />
              (g) Fraudulent, misleading, or inaccurate job postings;
                  <br />
              (h) Any content you upload, submit, or transmit through the Platform;
                  <br />
              (i) Your Talent Management Activities and hiring decisions.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              20.2 Procedure: GrabJobZ reserves the right to assume exclusive defence and control of any matter subject to indemnification by you, and you agree to cooperate with our defence of such claims.
            </p>
          </div>
        </div>
      </div>

      {/* SUSPENSION AND TERMINATION */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#FB2C36] to-[#F6339A] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <BsFillPersonXFill size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
           SUSPENSION AND TERMINATION
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FEF2F2] border border-[#FFE2E2] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              21.1 Termination by You: You may terminate your account at any time by contacting us at <a href="mailto:info@grabjobz.com" className="text-blue-600 hover:text-blue-700 underline transition-colors">info@grabjobz.com</a>. Termination does not entitle you to a refund of any fees paid or unused credits.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              21.2 Termination by GrabJobZ: GrabJobZ may suspend or terminate your access to the Platform immediately, with or without notice, for any reason, including but not limited to:
                  <br />
              (a) Violation of these Terms;
                  <br />
              (b) Suspected fraudulent, abusive, or illegal activity;
  <br />
              (c) Non-payment of applicable fees;
                  <br />
              (d) Risk to the Platform, other users, or third parties;
                  <br />
              (e) Legal or regulatory requirements;
                  <br />
              (f) Extended periods of inactivity.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              21.3 Effect of Termination: Upon termination:
                  <br />
              (a) Your right to access and use the Platform ceases immediately;
                  <br />
              (b) Unused credits may be forfeited without refund;
                  <br />
              (c) GrabJobZ may delete your account data, subject to legal retention requirements;
                  <br />
              (d) Provisions that should reasonably survive termination shall survive, including Sections 12 (Intellectual Property), 14 (Confidentiality), 18 (Disclaimer), 19 (Limitation of Liability), 20 (Indemnification), and 23 (Governing Law).
            </p>
          </div>
        </div>
      </div>

      {/* FORCE MAJEURE */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div
            className="text-white p-3 rounded-xl shrink-0 self-start sm:self-auto"
            style={{
              background: "linear-gradient(135deg, #6B7280 0%, #4B5563 100%)",
            }}
          >
            <FaBalanceScale size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            FORCE MAJEURE
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              22.1 GrabJobZ shall not be liable for any failure or delay in performing its obligations under these Terms due to causes beyond its reasonable control, including but not limited to:
                  <br />
              (a) Natural disasters, acts of God, or extreme weather;
                  <br />
              (b) War, terrorism, civil unrest, or armed conflict;
                  <br />
              (c) Epidemics, pandemics, or public health emergencies;
                  <br />
              (d) Government actions, laws, regulations, or embargoes;
                  <br />
              (e) Labour disputes, strikes, or lockouts;
                  <br />
              (f) Infrastructure failures, including power outages or internet disruptions;
                  <br />
              (g) Third-party service provider failures;
                  <br />
              (h) Cyberattacks, hacking, or security incidents.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              22.2 In such events, GrabJobZ's obligations shall be suspended for the duration of the force majeure event.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);



