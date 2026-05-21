import React from "react";
import { FiSettings } from "react-icons/fi";

export const CookieControl = () => (
  <div className="max-w-5xl mx-auto">
      {/* Your Rights and Cookie Choices */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #F6339A 0%, #FF2056 100%)" }}>
            <FiSettings size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
            6. YOUR RIGHTS AND COOKIE CHOICES
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FAF5FF] border border-[#F3E8FF] rounded-xl p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              6.1 CONSENT MANAGEMENT (ALL USERS)
            </h3>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: '#4A5565' }}>When you first visit our Platform, a Cookie Consent Banner will appear. You may:</p>
            <div className="space-y-6 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              <div className="flex gap-4">
                <span className="shrink-0 text-purple-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Accept All Cookies:</span> Enables all cookie categories including analytics and marketing.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-purple-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Accept Essential Only:</span> Only strictly necessary cookies will be active; analytics and marketing cookies will be blocked.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-purple-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Customise Preferences:</span> Toggle individual cookie categories on or off via the Preference Centre.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-purple-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Withdraw Consent:</span> You may withdraw your consent at any time by accessing the Cookie Preference Centre in the website footer. Withdrawal does not affect the lawfulness of processing carried out before withdrawal.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              6.2 BROWSER CONTROLS
            </h3>
            <div className="space-y-6 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>Block all cookies, specific cookies, or cookies from specific domains.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>Delete all cookies or cookies from specific periods.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>Receive notifications when cookies are being set.</p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>Enable "Do Not Track" signals (note: compliance by third parties may vary).</p>
              </div>
            </div>

            <div className="bg-[#DBEAFE]/40 border border-[#DBEAFE] rounded-xl p-6 mt-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#1E3A5F] mb-6">Browser Cookie Settings:</h4>
              <div className="space-y-4 text-sm sm:text-base" style={{ color: '#4A5565' }}>
                <p><span className="font-semibold text-[#1E3A5F]">Chrome:</span> Settings &gt; Privacy and Security &gt; Cookies</p>
                <p><span className="font-semibold text-[#1E3A5F]">Firefox:</span> Options &gt; Privacy &amp; Security &gt; Cookies and Site Data</p>
                <p><span className="font-semibold text-[#1E3A5F]">Safari:</span> Preferences &gt; Privacy &gt; Manage Website Data</p>
                <p><span className="font-semibold text-[#1E3A5F]">Edge:</span> Settings &gt; Cookies and Site Permissions</p>
              </div>
              <p className="mt-6 text-xs sm:text-sm font-medium text-[#7C3AED] italic">
                Note: Disabling certain cookies may impair platform functionality including login, saved searches, and job alerts.
              </p>
            </div>
          </div>

          <div className="bg-[#FFF7ED] border border-[#FFEDD4] rounded-xl p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              6.3 OPT-OUT OF THIRD-PARTY ANALYTICS/ADVERTISING
            </h3>
            <div className="space-y-6 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              <div className="flex gap-4">
                <span className="shrink-0 text-orange-500 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Google Analytics:</span> Install the Google Analytics Opt-out Browser Add-on at <span className="text-blue-600 break-all">tools.google.com/dlpage/gaoptout</span>
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-orange-500 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Google Ads:</span> Manage ad personalisation at <span className="text-blue-600 break-all">adssettings.google.com</span>
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-orange-500 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Meta (Facebook) Ads:</span> Manage preferences at <span className="text-blue-600 break-all">facebook.com/ads/preferences</span>
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-orange-500 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">LinkedIn Ads:</span> Opt out via <span className="text-blue-600 break-all">linkedin.com/psettings/advertising</span>
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-orange-500 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">NAI (Network Advertising Initiative):</span> Opt out at <span className="text-blue-600 break-all">optout.networkadvertising.org</span>
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-orange-500 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Digital Advertising Alliance India (DAAI):</span> Follow DAAI opt-out mechanisms at <span className="text-blue-600 break-all">daaindia.org</span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              6.4 RIGHTS AS A DATA PRINCIPAL (DPDP ACT 2023 - INDIA)
            </h3>
            <div className="space-y-6 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              <div className="flex gap-4">
                <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right to Information (S.11):</span> Right to be informed about personal data collected and processing activities.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right of Access (S.11):</span> Right to obtain a summary of your personal data processed by GrabJobZ.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right of Correction and Erasure (S.12):</span> Right to correct inaccurate or incomplete data and to request erasure of data no longer necessary.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right to Grievance Redressal (S.13):</span> Right to have grievances addressed by our Data Protection Officer within the prescribed period.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right to Nominate (S.14):</span> Right to nominate another individual to exercise your rights in the event of incapacity or death.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-green-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right to Withdraw Consent (S.6(5)):</span> Right to withdraw consent for processing at any time; withdrawal does not affect prior lawful processing.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
              6.5 YOUR RIGHTS UNDER GDPR (EEA USERS)
            </h3>
            <div className="space-y-6 text-sm sm:text-base leading-relaxed" style={{ color: '#4A5565' }}>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right of Access (Art. 15):</span> Obtain confirmation of whether your data is processed and receive a copy.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right to Rectification (Art. 16):</span> Correct inaccurate or incomplete personal data.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right to Erasure – Right to be Forgotten (Art. 17):</span> Request deletion where data is no longer necessary, consent is withdrawn, or no overriding legitimate ground exists.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right to Restriction (Art. 18):</span> Restrict processing in defined circumstances.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right to Data Portability (Art. 20):</span> Receive your personal data in a structured, commonly used, machine-readable format.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right to Object (Art. 21):</span> Object to processing based on legitimate interests, including profiling.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right to Withdraw Consent (Art. 7(3)):</span> Withdraw consent at any time for consent-based processing.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="shrink-0 text-blue-600 mt-[3px] leading-none">•</span>
                <p>
                  <span className="font-semibold text-[#1E3A5F]">Right to Lodge a Complaint:</span> Lodge a complaint with your national Data Protection Authority (DPA) in the EEA.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
  </div>
);

