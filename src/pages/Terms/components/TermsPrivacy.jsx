import React from "react";
import { MdCookie } from "react-icons/md";
import { FaUserSlash } from "react-icons/fa";

export const TermsPrivacy = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
    <div className="max-w-5xl mx-auto space-y-6">
      {/* CONFIDENTIALITY */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#F0B100] to-[#FF6900] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <MdCookie size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
           CONFIDENTIALITY
          </h2>
        </div>

        <div className="sm:ml-14">
          <div className="bg-[#FFF7ED] border border-[#FFEDD4] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              14.1 Confidential Information: Users acknowledge that through use of the Platform, they may have access to confidential and proprietary information, including but not limited to:
               <br />
              (a) Candidate Data and profiles;
               <br />
              (b) Pricing, commercial terms, and business arrangements;
               <br />
              (c) Internal reports, analytics, and outputs;
               <br />
              (d) Search results, algorithms, and methodologies;
               <br />
              (e) Trade secrets and proprietary methods.
            </p>
             <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              14.2 Obligations: You agree to:
               <br />
              (a) Maintain strict confidentiality of all Confidential Information;
               <br />
              (b) Not disclose Confidential Information to any third party without authorisation;
               <br />
              (c) Use Confidential Information only for purposes permitted under these Terms;
               <br />
              (d) Implement reasonable security measures to protect Confidential Information.
            </p>
             <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              14.3 Exceptions: Confidentiality obligations shall not apply to information that:
               <br />
              (a) Is or becomes publicly available without breach of these Terms;
               <br />
              (b) Was known to you prior to disclosure;
               <br />
              (c) Is independently developed without use of Confidential Information;
               <br />
              (d) Is required to be disclosed by law or court order (with prompt notice to GrabJobZ).
            </p>
          </div>
        </div>
      </div>

      {/* PRIVACY AND DATA PROTECTION */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#FB2C36] to-[#F6339A] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <FaUserSlash size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            PRIVACY AND DATA PROTECTION
          </h2>
        </div>

        <div className="sm:ml-14">
          <div className="bg-[#FEF2F2] border border-[#FFE2E2] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              15.1 Privacy Policy: Your use of the Platform is subject to our Privacy Policy, which describes how we collect, use, store, and protect your Personal Data.
            </p>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              15.2 Data Processing: GrabJobZ processes Personal Data in accordance with:
               <br />
              (a) The Digital Personal Data Protection Act, 2023 (India);
               <br />
              (b) The General Data Protection Regulation (EU) 2016/679, where applicable;
               <br />
              (c) Other applicable data protection laws.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              15.3 International Transfers: Your data may be processed in India or other jurisdictions where our service providers operate. Where required, we implement appropriate safeguards for international data transfers, including standard contractual clauses.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              15.4 Your Rights: Subject to applicable law, you may exercise rights including:
               <br />
              (a) Right to access Personal Data;
               <br />
              (b) Right to correction of inaccurate data;
               <br />
              (c) Right to erasure (right to be forgotten);
               <br />
              (d) Right to restriction of processing;
               <br />
              (e) Right to data portability;
               <br />
              (f) Right to object to processing;
               <br />
              (g) Right to withdraw consent.
               <br />
              Requests may be submitted to <a href="mailto:info@grabjobz.com" className="text-blue-600 hover:text-blue-700 underline transition-colors">info@grabjobz.com</a>.
            </p>
             <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              15.5 Data Security: We implement commercially reasonable technical and organisational measures to protect Personal Data, including encryption, access controls, and monitoring. However, no system is completely secure, and we cannot guarantee absolute security.
            </p>
          </div>
        </div>
      </div>

      {/* COOKIES AND TRACKING TECHNOLOGIES */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#F0B100] to-[#FF6900] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <MdCookie size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            COOKIES AND TRACKING TECHNOLOGIES
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FFF7ED] border border-[#FFEDD4] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              16.1 The Platform uses cookies and similar tracking technologies as described in our Cookie Policy.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              16.2 Types of Cookies:
                  <br />
              (a) Essential Cookies: Required for authentication, security, and core functionality;
                  <br />
              (b) Functional Cookies: Enable personalisation, saved preferences, and enhanced features;
                  <br />
              (c) Analytics Cookies: Measure traffic, user behaviour, and Platform performance;
                  <br />
              (d) Marketing Cookies: Support campaign attribution and remarketing where lawful.
            </p>
                <br />

            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              16.3 Third-Party Cookies: Cookies may be set by third-party service providers, including analytics providers, cloud vendors, and advertising partners. Their respective privacy policies apply.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              16.4 Your Choices: You may manage cookie preferences through:
                  <br />
              (a) Browser settings;
                  <br />
              (b) Consent management tools provided on the Platform.
                  <br />
              Disabling certain cookies may affect Platform functionality.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);



