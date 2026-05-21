import React from "react";
import { FaShieldAlt, FaEnvelope } from "react-icons/fa";
import { RiShieldLine } from "react-icons/ri";

export const CookieLegalFooter = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pb-12">
    <div className="max-w-5xl mx-auto">
      {/* Proprietary Data Protection */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #FF6900 0%, #F0B100 100%)" }}>
            <RiShieldLine size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            12. PROPRIETARY DATA PROTECTION AND PLATFORM INTEGRITY
          </h2>
        </div>
        <div className="sm:ml-14 mb-8">
          <p className="text-sm sm:text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
            The following provisions protect GrabJobZ's proprietary assets, platform integrity, and commercial interests. These clauses form part of this Cookie Policy and must be read in conjunction with the Terms of Service and Acceptable Use Policy.
          </p>
        </div>
        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FFF7ED] border border-[#FFEDD4] rounded-xl p-6">
            <h3 className="font-semibold text-[#1E3A5F] mb-6 text-lg">12.1 CONFIDENTIALITY OF PROPRIETARY DATA ASSETS</h3>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: '#4A5565' }}>
              By accessing the GrabJobZ Platform, users acknowledge and agree that all candidate datasets, employer datasets, sourcing methodologies, metadata structures, algorithmic search logic, ranking systems, and match-scoring models constitute confidential proprietary assets of GrabJobZ. These assets are protected under:
            </p>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              <div className="flex gap-4">
                <span className="shrink-0 text-orange-600">•</span>
                <p>Section 43A and Section 72 of the Information Technology Act, 2000.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-orange-600">•</span>
                <p>Applicable trade secret and confidentiality laws of India.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-orange-600">•</span>
                <p>The terms of the User Agreement accepted at registration.</p>
              </div>
            </div>
          </div>
          <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-6">
            <h3 className="font-semibold text-[#1E3A5F] mb-6 text-lg">12.2 ANTI-CIRCUMVENTION OBLIGATIONS</h3>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: '#4A5565' }}>Users shall not, directly or indirectly:</p>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              <div className="flex gap-4">
                <span className="shrink-0 text-green-600">•</span>
                <p>Circumvent, bypass, or exploit the Platform's credit or payment systems.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-green-600">•</span>
                <p>Duplicate, replicate, or reconstruct any workflow, export, database, or algorithm of the Platform.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-green-600">•</span>
                <p>Manually recreate or extract any component of the GrabJobZ database, search index, or recruiter toolset.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-green-600">•</span>
                <p>Use automated tools, bots, scrapers, or scripts to extract data from the Platform beyond what is explicitly permitted by the API Terms.</p>
              </div>
            </div>
          </div>
          <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-6">
            <h3 className="font-semibold text-[#1E3A5F] mb-6 text-lg">12.3 PROHIBITION ON COMPETITIVE USE</h3>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: '#4A5565' }}>Access to the GrabJobZ Platform and its data is strictly prohibited for the purpose of:</p>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600">•</span>
                <p>Building, developing, or enhancing any competing recruitment platform, job marketplace, or talent database.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600">•</span>
                <p>Generating training data for artificial intelligence or machine learning models that compete with GrabJobZ services.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600">•</span>
                <p>Sourcing candidates, employer contacts, or proprietary datasets for commercial exploitation outside the Platform.</p>
              </div>
            </div>
          </div>
          <div className="bg-[#FEF2F2] border border-[#FCE7F3] rounded-xl p-6">
            <h3 className="font-semibold text-[#1E3A5F] mb-6 text-lg">12.4 AUDIT AND MONITORING RIGHTS</h3>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: '#4A5565' }}>GrabJobZ reserves the right to:</p>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              <div className="flex gap-4">
                <span className="shrink-0 text-red-600">•</span>
                <p>Monitor and investigate platform usage for suspicious activity, abnormal data exports, scraping patterns, or abuse of service.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-red-600">•</span>
                <p>Suspend or terminate accounts where such activity is detected, with or without prior notice.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-red-600">•</span>
                <p>Pursue civil remedies, injunctive relief, and damages under applicable Indian and international law.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-red-600">•</span>
                <p>Disclose information to law enforcement or regulatory authorities where required or permitted by law.</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-red-100">
              <h4 className="font-bold text-[#991B1B] mb-2 uppercase text-xs tracking-wider">Legal Notice:</h4>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
                Violation of these provisions may constitute an offence under Section 43, Section 66, and Section 66C of the Information Technology Act, 2000, and may attract civil and criminal liability. GrabJobZ reserves all rights and remedies available under applicable law.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Governing Law */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #1E3A5F 0%, #2B7FFF 100%)" }}>
            <FaShieldAlt size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            13. GOVERNING LAW AND JURISDICTION
          </h2>
        </div>
        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-6">
            <h3 className="font-semibold text-[#1E3A5F] mb-4 text-lg">13.1 GOVERNING LAW</h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              This Cookie Policy is governed by and construed in accordance with the laws of the Republic of India, including the DPDP Act, 2023, the IT Act, 2000, and applicable rules thereunder. For users in the EEA, the GDPR applies to the extent it governs processing of their personal data.
            </p>
          </div>

          <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-6">
            <h3 className="font-semibold text-[#1E3A5F] mb-4 text-lg">13.2 JURISDICTION</h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              Any disputes arising under this Cookie Policy shall be subject to the exclusive jurisdiction of the competent courts in India, without prejudice to any mandatory local jurisdiction rights available to EEA data subjects under applicable EU law.
            </p>
          </div>

          <div className="bg-[#FAF5FF] border border-[#F3E8FF] rounded-xl p-6">
            <h3 className="font-semibold text-[#1E3A5F] mb-4 text-lg">13.3 SEVERABILITY</h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              If any provision of this Cookie Policy is found to be invalid, unlawful, or unenforceable by a court of competent jurisdiction, such provision shall be severed from this Policy without affecting the validity and enforceability of the remaining provisions.
            </p>
          </div>

          <div className="bg-[#FFF7ED] border border-[#FFEDD4] rounded-xl p-6">
            <h3 className="font-semibold text-[#1E3A5F] mb-4 text-lg">13.4 ENTIRE AGREEMENT</h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              This Cookie Policy, together with the GrabJobZ Privacy Policy and Terms of Service, constitutes the entire agreement between GrabJobZ and the user with respect to the use of cookies and tracking technologies on the Platform.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
            <h3 className="font-semibold text-[#1E3A5F] mb-4 text-lg">13.5 LANGUAGE</h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              This Cookie Policy is drafted in the English language. In the event of any conflict between an English version and any translation, the English language version shall prevail.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Us */}
      <div className="bg-[linear-gradient(135deg,rgba(0,128,255,0.05)_0%,rgba(30,58,95,0.05)_100%)] border border-[#0080FF33] rounded-2xl p-5 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-[#1E3A5F] text-white p-3 rounded-xl shrink-0 self-start">
            <FaEnvelope size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            CONTACT US
          </h2>
        </div>
        <div className="sm:ml-14">
          <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: '#4A5565' }}>
            For all cookie-related queries, consent withdrawals, or data rights requests:
          </p>
          <div className="font-semibold text-sm sm:text-base mb-2">
            Email: <a href="mailto:info@grabjobz.com" className="text-blue-600 hover:underline">info@grabjobz.com</a>
          </div>
          <p className="text-xs sm:text-sm text-[#4A5565] mt-2 italic">
            Please reference "Cookie Policy Grievance" or "Data Rights Request" in your subject line.
          </p>
        </div>
      </div>

      <div className="mt-22 pt-8 border-t border-gray-200 text-center">
        <p className="text-sm font-semibold text-[#1E3A5F]">
          This Cookie Policy is effective as of 28 April 2026.
        </p>
        <p className="text-xs text-[#4A5565] mt-2">
          © 2026 GrabJobZ. All Rights Reserved.
        </p>
      </div>
    </div>
  </div>
);

