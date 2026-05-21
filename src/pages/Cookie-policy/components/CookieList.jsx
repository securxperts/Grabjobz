import React from "react";
import { FiSettings } from "react-icons/fi";

export const CookieList = () => (
  <div className="max-w-5xl mx-auto">
      {/* Categories of Cookies */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #00C950 0%, #00BC7D 100%)" }}>
            <FiSettings size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            2. CATEGORIES OF COOKIES WE USE
          </h2>
        </div>

        <div className="sm:ml-14">
          <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
            The table below sets out the categories of cookies used by GrabJobZ, their purpose, and the applicable legal basis under Indian law and GDPR.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#1E3A5F] text-white">
                  <th className="border border-[#1E3A5F] p-3 text-left font-semibold">Cookie Type</th>
                  <th className="border border-[#1E3A5F] p-3 text-left font-semibold">Purpose</th>
                  <th className="border border-[#1E3A5F] p-3 text-left font-semibold">Legal Basis (India)</th>
                  <th className="border border-[#1E3A5F] p-3 text-left font-semibold">Legal Basis (GDPR)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold">Strictly Necessary / Essential</td>
                  <td className="border border-gray-200 p-3">Login sessions, authentication, security tokens, CSRF protection, session management</td>
                  <td className="border border-gray-200 p-3">Legitimate interest / contractual necessity (DPDP Act, S.4)</td>
                  <td className="border border-gray-200 p-3">Art. 6(1)(b) GDPR – Performance of contract; Art. 6(1)(c) – Legal obligation</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 p-3 font-semibold">Functional / Preference</td>
                  <td className="border border-gray-200 p-3">Saved job searches, language settings, user preferences, region selection</td>
                  <td className="border border-gray-200 p-3">Legitimate interest / consent (DPDP Act, S.6)</td>
                  <td className="border border-gray-200 p-3">Art. 6(1)(a) – Consent; Art. 6(1)(f) – Legitimate interest</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold">Analytics / Performance</td>
                  <td className="border border-gray-200 p-3">Traffic patterns, page performance metrics, user behaviour heatmaps, error tracking</td>
                  <td className="border border-gray-200 p-3">Consent (DPDP Act, S.6)</td>
                  <td className="border border-gray-200 p-3">Art. 6(1)(a) GDPR – Consent</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 p-3 font-semibold">Marketing / Advertising</td>
                  <td className="border border-gray-200 p-3">Campaign attribution, remarketing pixels, conversion tracking (where lawful)</td>
                  <td className="border border-gray-200 p-3">Explicit consent (DPDP Act, S.6(2))</td>
                  <td className="border border-gray-200 p-3">Art. 6(1)(a) GDPR – Explicit consent; Recital 32</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-gray-200 p-3 font-semibold">Security & Fraud Prevention</td>
                  <td className="border border-gray-200 p-3">Bot detection, IP-rate limiting, anomaly detection, session integrity</td>
                  <td className="border border-gray-200 p-3">Legitimate interest (DPDP Act, S.4)</td>
                  <td className="border border-gray-200 p-3">Art. 6(1)(f) GDPR – Legitimate interest</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-[#FFF7ED] border border-[#FFEDD4] rounded-xl p-4 sm:p-5 mt-4">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              NOTE ON STRICTLY NECESSARY COOKIES:
            </h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
              Strictly necessary cookies are deployed without requiring your prior consent because they are essential to the technical delivery of the Service. Under the DPDP Act 2023, processing for the performance of a contract with the data principal does not require separate consent where the data is necessary to provide the service requested.
            </p>
          </div>
        </div>
      </div>

      {/* Specific Cookies and Tracking Technologies */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #AD46FF 0%, #F6339A 100%)" }}>
            <FiSettings size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            3. SPECIFIC COOKIES AND TRACKING TECHNOLOGIES
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6 uppercase" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              3.1 ESSENTIAL & SECURITY COOKIES
            </h3>
            <div className="space-y-6 text-sm sm:text-base" style={{ color: '#4A5565' }}>
              <p><span className="font-semibold">grabjobz_session:</span> Session management and authentication state. Duration: Session only.</p>
              <p><span className="font-semibold">csrf_token:</span> Cross-site request forgery protection. Duration: Session only.</p>
              <p><span className="font-semibold">auth_token:</span> Encrypted authentication token for logged-in users. Duration: 30 days (persistent) or session (if "remember me" is not selected).</p>
              <p><span className="font-semibold">sec_flag:</span> Security integrity flag for suspicious activity prevention. Duration: Session only.</p>
            </div>
          </div>

          <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6 uppercase" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              3.2 FUNCTIONAL COOKIES
            </h3>
            <div className="space-y-6 text-sm sm:text-base" style={{ color: '#4A5565' }}>
              <p><span className="font-semibold">pref_language:</span> Stores your preferred display language. Duration: 12 months.</p>
              <p><span className="font-semibold">saved_search:</span> Stores recently executed job search criteria for convenience. Duration: 6 months.</p>
              <p><span className="font-semibold">ui_prefs:</span> Stores interface preferences such as list vs. grid view. Duration: 12 months.</p>
            </div>
          </div>

          <div className="bg-[#FAF5FF] border border-[#F3E8FF] rounded-xl p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6 uppercase" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              3.3 ANALYTICS COOKIES
            </h3>
            <div className="space-y-6 text-sm sm:text-base" style={{ color: '#4A5565' }}>
              <p><span className="font-semibold">_ga / _gid (Google Analytics):</span> Aggregated usage and traffic analysis. Duration: _ga – 2 years; _gid – 24 hours.</p>
              <p><span className="font-semibold">_gat_UA-XXXXXX:</span> Request throttling for Google Analytics. Duration: 1 minute.</p>
              <p><span className="font-semibold">perf_metrics:</span> Internal performance metric sampling. Duration: 30 days.</p>
            </div>
          </div>

          <div className="bg-[#FFF7ED] border border-[#FFEDD4] rounded-xl p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6 uppercase" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              3.4 MARKETING & REMARKETING COOKIES (CONSENT REQUIRED)
            </h3>
            <div className="space-y-6 text-sm sm:text-base" style={{ color: '#4A5565' }}>
              <p><span className="font-semibold">_fbp (Meta Pixel):</span> Conversion tracking and remarketing via Meta platforms. Duration: 90 days.</p>
              <p><span className="font-semibold">_gcl_au (Google Ads):</span> AdSense and Google Ads conversion measurement. Duration: 90 days.</p>
              <p><span className="font-semibold">li_fat_id (LinkedIn Insight Tag):</span> Professional network audience measurement. Duration: 30 days.</p>
            </div>
          </div>
        </div>
      </div>
  </div>
);

