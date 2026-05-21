import React from "react";
import { BiCookie } from "react-icons/bi";
import { FaShieldAlt } from "react-icons/fa";

export const CookieCompliance = () => (
  <div className="max-w-5xl mx-auto">
      {/* Third-Party Cookies and Service Providers */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #615FFF 0%, #AD46FF 100%)" }}>
            <BiCookie size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            4. THIRD-PARTY COOKIES AND SERVICE PROVIDERS
          </h2>
        </div>

        <div className="sm:ml-14">
          <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
            GrabJobZ engages third-party service providers who may set their own cookies on your device. These providers include, but are not limited to:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#1E3A5F] text-white">
                  <th className="border border-[#1E3A5F] p-3 text-left font-semibold">Service Provider</th>
                  <th className="border border-[#1E3A5F] p-3 text-left font-semibold">Purpose</th>
                  <th className="border border-[#1E3A5F] p-3 text-left font-semibold">Data Transferred</th>
                  <th className="border border-[#1E3A5F] p-3 text-left font-semibold">Privacy Policy</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Google Analytics (Google LLC)</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Web analytics and performance monitoring</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Usage data, IP address (anonymised)</td>
                  <td className="border border-gray-200 p-3"><a href="https://policies.google.com" className="text-blue-600 hover:underline">policies.google.com</a></td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Google Ads / AdSense</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Advertising attribution and remarketing</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Interaction data, device ID</td>
                  <td className="border border-gray-200 p-3"><a href="https://policies.google.com" className="text-blue-600 hover:underline">policies.google.com</a></td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Meta Platforms (Facebook Pixel)</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Conversion tracking and remarketing</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Event data, hashed identifiers</td>
                  <td className="border border-gray-200 p-3"><a href="https://facebook.com/privacy" className="text-blue-600 hover:underline">facebook.com/privacy</a></td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">LinkedIn (Microsoft Corp)</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Professional audience analytics</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Profile identifiers, event data</td>
                  <td className="border border-gray-200 p-3"><a href="https://linkedin.com/legal" className="text-blue-600 hover:underline">linkedin.com/legal</a></td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Cloud Infrastructure Vendors</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">CDN, caching, session delivery</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Request metadata, IP (anonymised)</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Vendor-specific policy</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">CRM / Email Automation Platforms</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">User lifecycle and job alert delivery</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Email, interaction data</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Vendor-specific policy</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-6 mt-6">
            <h3 className="text-lg font-bold text-[#1E3A5F] mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              INTERNATIONAL DATA TRANSFERS (GDPR):
            </h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
              Some third-party providers are based outside the European Economic Area (EEA). Where personal data is transferred internationally by such providers, GrabJobZ requires that adequate safeguards exist, such as Standard Contractual Clauses (SCCs) under Article 46 GDPR, adequacy decisions, or equivalent mechanisms. Users in the EEA may contact us for details of such safeguards.
            </p>
          </div>

          <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-6 mt-4">
            <h3 className="text-lg font-bold text-[#1E3A5F] mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              CROSS-BORDER DATA TRANSFER (INDIA - DPDP ACT 2023):
            </h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
              Transfer of personal data outside India by our third-party service providers is subject to Section 16 of the DPDP Act, 2023. GrabJobZ ensures that such transfers are only made to countries or territories approved by the Central Government or pursuant to standard contractual protections consistent with the DPDP Act. No personal data is transferred to restricted territories without adequate safeguards.
            </p>
          </div>
        </div>
      </div>

      {/* Legal Basis for Cookie Processing */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #00C950 0%, #00BC7D 100%)" }}>
            <FaShieldAlt size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            5. LEGAL BASIS FOR COOKIE PROCESSING
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              5.1 UNDER INDIAN LAW
            </h3>
            <p className="text-sm sm:text-base mb-6 text-[#4A5565]">Our use of cookies is governed by:</p>
            <div className="space-y-6 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Digital Personal Data Protection Act, 2023 (DPDP Act):</span> Consent (Section 6), Legitimate use (Section 7), and the rights of Data Principals (Sections 11–14).
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Information Technology Act, 2000 (IT Act):</span> Section 43A – reasonable security practices; Section 72A – confidentiality and privacy obligations.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">IT (SPDI) Rules, 2011:</span> Rule 5 – lawful collection of sensitive personal data; Rule 6 – disclosure requirements.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Consumer Protection Act, 2019 and Consumer Protection (E-Commerce) Rules, 2020:</span> Transparency obligations for online platforms.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              5.2 UNDER GDPR (FOR EEA USERS)
            </h3>
            <div className="space-y-6 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Article 6(1)(a):</span> Freely given, specific, informed, and unambiguous consent for analytics and marketing cookies.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Article 6(1)(b):</span> Contractual necessity for strictly essential cookies enabling login and platform delivery.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Article 6(1)(c):</span> Legal obligation compliance where mandated by applicable law.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Article 6(1)(f):</span> Legitimate interests for security, fraud prevention, and platform stability, subject to a balancing test.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Article 7 and Recital 32:</span> Consent must be freely given, granular per purpose, revocable at any time without detriment.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">ePrivacy Directive (Cookie Law) 2002/58/EC (as amended):</span> Prior consent is required for all non-essential cookies placed on EEA users' devices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
  </div>
);

