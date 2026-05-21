import React from "react";
import { FaEnvelope, FaCookieBite } from "react-icons/fa";

export const CookiePolicyInfo = () => (
  <div className="max-w-5xl mx-auto">
      {/* Grievance Redressal */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #615FFF 0%, #AD46FF 100%)" }}>
            <FaEnvelope size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            10. GRIEVANCE REDRESSAL (INDIA)
          </h2>
        </div>
        <div className="sm:ml-14 space-y-6">
          <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
            In compliance with Rule 5(9) of the IT (SPDI) Rules, 2011, and Section 13 of the DPDP Act, 2023, GrabJobZ has appointed a Grievance Officer. Any complaints, concerns, or queries relating to this Cookie Policy or the processing of your personal data shall be addressed to:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <tbody>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F] w-1/3">Designation</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Grievance Officer / Data Protection Contact – GrabJobZ</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Email</td>
                  <td className="border border-gray-200 p-3"><a href="mailto:info@grabjobz.com" className="text-blue-600 hover:underline">info@grabjobz.com</a></td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Subject Line</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Cookie Policy Grievance / Data Principal Rights Request</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Response Time</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Acknowledgment within 72 hours; Resolution within 30 days (DPDP Act, S.13)</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Regulatory Authority (India)</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Data Protection Board of India (once operational) / CERT-In for cybersecurity matters</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold text-[#1E3A5F]">Supervisory Authority (GDPR/EEA)</td>
                  <td className="border border-gray-200 p-3 text-[#4A5565]">Relevant national Data Protection Authority (DPA) in the EEA member state</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Updates to This Cookie Policy */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #AD46FF 0%, #615FFF 100%)" }}>
            <FaCookieBite size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            11. UPDATES TO THIS COOKIE POLICY
          </h2>
        </div>
        <div className="sm:ml-14 space-y-6 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
          <p>GrabJobZ reserves the right to update or amend this Cookie Policy at any time to reflect changes in:</p>
          <div className="space-y-6">
            <div className="flex gap-4">
              <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
              <p>Applicable law, regulatory guidance, or judicial interpretation.</p>
            </div>
            <div className="flex gap-4">
              <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
              <p>Our use of cookies, tracking technologies, or third-party service providers.</p>
            </div>
            <div className="flex gap-4">
              <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
              <p>Technological or operational changes to the Platform.</p>
            </div>
          </div>

          <p className="font-semibold text-[#1E3A5F] mt-8">Material changes will be communicated by:</p>
          <div className="space-y-6">
            <div className="flex gap-4">
              <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
              <p>Posting a revised Policy on our website with an updated Effective Date.</p>
            </div>
            <div className="flex gap-4">
              <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
              <p>Displaying a prominent notice on the Platform notifying users of the change.</p>
            </div>
            <div className="flex gap-4">
              <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
              <p>Resetting the Cookie Consent Banner where required to obtain fresh consent.</p>
            </div>
            <div className="flex gap-4">
              <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
              <p>Email notification to registered users for significant changes affecting their rights (where practicable).</p>
            </div>
          </div>

          <p className="italic mt-8 border-l-4 border-blue-100 pl-4 bg-blue-50/30 py-3 rounded-r-xl">
            Continued use of the Platform after the revised Effective Date constitutes acceptance of the updated Policy to the extent permissible under applicable law. Where renewed consent is required by law, we will obtain it through the Cookie Consent Banner.
          </p>
        </div>
      </div>
  </div>
);

