import React from "react";
import { FaShieldAlt } from "react-icons/fa";
import { RiShieldLine } from "react-icons/ri";

export const CookieSecurity = () => (
  <div className="max-w-5xl mx-auto">
      {/* Cookie Retention Periods */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #00C950 0%, #00BC7D 100%)" }}>
            <FaShieldAlt size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            7. COOKIE RETENTION PERIODS
          </h2>
        </div>

        <div className="sm:ml-14">
          <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
            Cookies are retained only for as long as necessary to fulfil the purpose for which they were set. The table below specifies retention periods by category:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#1E3A5F] text-white">
                  <th className="border border-[#1E3A5F] p-3 text-left font-semibold">Cookie Category</th>
                  <th className="border border-[#1E3A5F] p-3 text-left font-semibold">Retention Period</th>
                  <th className="border border-[#1E3A5F] p-3 text-left font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Essential / Security</td>
                  <td className="border border-gray-200 p-3">Session (browser close) to 30 days</td>
                  <td className="border border-gray-200 p-3">Authentication and security tokens expire automatically; extended retention only where 'Remember Me' is elected by the user</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Functional / Preference</td>
                  <td className="border border-gray-200 p-3">Up to 12 months</td>
                  <td className="border border-gray-200 p-3">Re-set on each session where preference is actively used; automatically cleared on account deletion</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Analytics (e.g. Google Analytics _ga)</td>
                  <td className="border border-gray-200 p-3">Up to 24 months</td>
                  <td className="border border-gray-200 p-3">Anonymised and aggregated; no personal profiling beyond platform usage metrics; subject to consent withdrawal</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Marketing / Remarketing</td>
                  <td className="border border-gray-200 p-3">Up to 90 days</td>
                  <td className="border border-gray-200 p-3">Only deployed post-consent; automatically purged on consent withdrawal or cookie deletion; not retained beyond campaign lifecycle</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Security & Fraud Prevention</td>
                  <td className="border border-gray-200 p-3">Session to 30 days</td>
                  <td className="border border-gray-200 p-3">Retained only as long as required for threat detection and mitigation</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Children's Privacy and Cookies */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #FB2C36 0%, #F6339A 100%)" }}>
            <FaShieldAlt size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            8. CHILDREN'S PRIVACY AND COOKIES
          </h2>
        </div>
        <div className="sm:ml-14 space-y-6">
          <p className="text-sm sm:text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
            GrabJobZ does not knowingly collect personal data from individuals below the age of 18 years through cookies or any other means. Our platform is designed for adult job seekers and employers.
          </p>
          <div className="bg-[#FEF2F2] border border-[#FFE2E2] rounded-xl p-6">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>DPDP ACT 2023 – CHILDREN'S DATA (SECTION 9)</h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              In compliance with Section 9 of the DPDP Act, 2023, GrabJobZ shall not process personal data of a child (defined as a person below 18 years of age) without verifiable parental or guardian consent. Where we become aware that a minor has accessed our platform and data has been inadvertently collected, we will promptly delete such data upon notification.
            </p>
          </div>
        </div>
      </div>

      {/* Data Security Measures */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #00C950 0%, #00BC7D 100%)" }}>
            <RiShieldLine size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            9. DATA SECURITY MEASURES
          </h2>
        </div>
        <div className="sm:ml-14 space-y-6">
          <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
            GrabJobZ implements appropriate technical and organisational measures to protect cookie data and associated personal data from unauthorised access, disclosure, alteration, or destruction. These measures include:
          </p>
          <div className="space-y-6 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
            <div className="flex gap-4">
              <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
              <p>Encryption of data in transit using TLS 1.2 or higher protocols.</p>
            </div>
            <div className="flex gap-4">
              <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
              <p>Secure, HttpOnly, and SameSite cookie attributes to prevent cross-site scripting and request forgery attacks.</p>
            </div>
            <div className="flex gap-4">
              <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
              <p>Regular security audits and vulnerability assessments of our cookie infrastructure.</p>
            </div>
            <div className="flex gap-4">
              <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
              <p>Restricted staff access to systems processing cookie data on a need-to-know basis.</p>
            </div>
            <div className="flex gap-4">
              <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
              <p>Third-party vendor security assessments as part of our supplier due diligence process.</p>
            </div>
            <div className="flex gap-4">
              <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
              <p>Incident response procedures compliant with CERT-In reporting obligations under the IT Act and DPDP Act notification requirements.</p>
            </div>
          </div>
        </div>
      </div>
  </div>
);

