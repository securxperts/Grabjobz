import React from "react";
import { FaCookieBite } from "react-icons/fa";

export const CookieIntro = () => (
  <>
    {/* Header - Full Width Gradient */}
    <div
      className="w-full pt-32 pb-12 sm:pt-40 sm:pb-16 lg:pt-48 lg:pb-20"
      style={{
        background: "linear-gradient(135deg, rgba(0, 128, 255, 0.05) 0%, rgba(239, 246, 255, 0.5) 50%, #FFFFFF 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-[#1E3A5F] mb-6 tracking-tight">
            GRABJOBZ COOKIE POLICY
          </h1>
          <p className="text-[#4A5565] font-light mb-6">Effective Date: 28 April 2026</p>
          <p className="text-sm text-[#4A5565] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
            Compliant with India DPDP Act 2023, IT Act 2000 & EU GDPR 2016/679
          </p>

          {/* Compliance Badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl px-4 py-3">
              <div className="text-xs text-[#00C950] font-semibold mb-6">DPDP Act 2023</div>
              <div className="text-sm font-bold text-[#1E3A5F]">India Compliant</div>
            </div>
            <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl px-4 py-3">
              <div className="text-xs text-[#2B7FFF] font-semibold mb-6">GDPR 2016/679</div>
              <div className="text-sm font-bold text-[#1E3A5F]">EU Compliant</div>
            </div>
            <div className="bg-[#FFF7ED] border border-[#FFEDD4] rounded-xl px-4 py-3">
              <div className="text-xs text-[#FF6900] font-semibold mb-6">IT Act 2000</div>
              <div className="text-sm font-bold text-[#1E3A5F]">Compliant</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 sm:pb-12 space-y-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Preamble */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
            <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #FF6900 0%, #F0B100 100%)" }}>
              <FaCookieBite size={18} />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
              PREAMBLE
            </h2>
          </div>

          <div className="sm:ml-14 space-y-6">
            <p className="text-sm sm:text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
              This Cookie Policy ("Policy") applies to GrabJobZ ("Platform", "We", "Us", "Our"), an online recruitment and job marketplace platform. This Policy explains how GrabJobZ uses cookies and similar tracking technologies when you access or use our website, mobile application, and related services (collectively, "Services").
            </p>
            <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-4 sm:p-5">
              <div className="space-y-6">
                <div className="text-sm" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
                  <span className="font-semibold">Registered Entity:</span> GrabJobZ
                </div>
                <div className="text-sm" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
                  <span className="font-semibold">Contact:</span> info@grabjobz.com
                </div>
                <div className="text-sm" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
                  <span className="font-semibold">Jurisdiction:</span> Republic of India
                </div>
                <p className="text-sm sm:text-base leading-relaxed mt-3" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
                  This Policy is governed by the Digital Personal Data Protection Act, 2023 (DPDP Act), the Information Technology Act, 2000 and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (SPDI Rules), as well as the General Data Protection Regulation (EU) 2016/679 (GDPR).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What Are Cookies */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
            <div className="text-white p-3 rounded-xl shrink-0 self-start" style={{ background: "linear-gradient(135deg, #2B7FFF 0%, #615FFF 100%)" }}>
              <FaCookieBite size={18} />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1E3A5F' }}>
              1. WHAT ARE COOKIES AND SIMILAR TECHNOLOGIES?
            </h2>
          </div>

          <div className="sm:ml-14 space-y-6">
            <p className="text-sm sm:text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
              Cookies are small text files placed on your device when you visit our Platform. They allow the Platform to recognise your device, remember your preferences, and provide a personalised experience. Similar technologies include web beacons, pixel tags, local storage objects, and device fingerprinting.
            </p>

            <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-4 sm:p-5 mt-4">
              <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
                1.1 FIRST-PARTY VS. THIRD-PARTY COOKIES
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-2">
                  <span className="text-[#00C950] mt-[3px] leading-none shrink-0">•</span>
                  <span className="text-sm sm:text-base" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
                    <span className="font-semibold">First-Party Cookies:</span> Placed directly by GrabJobZ on your device.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[#00C950] mt-[3px] leading-none shrink-0">•</span>
                  <span className="text-sm sm:text-base" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
                    <span className="font-semibold">Third-Party Cookies:</span> Set by external service providers acting on behalf of, or independently from, GrabJobZ.
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-4 sm:p-5">
              <h3 className="text-lg font-semibold text-[#1E3A5F] mb-6" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#1E3A5F' }}>
                1.2 SESSION VS. PERSISTENT COOKIES
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-2">
                  <span className="text-[#2B7FFF] mt-[3px] leading-none shrink-0">•</span>
                  <span className="text-sm sm:text-base" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
                    <span className="font-semibold">Session Cookies:</span> Temporary cookies that are deleted when you close your browser.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[#2B7FFF] mt-[3px] leading-none shrink-0">•</span>
                  <span className="text-sm sm:text-base" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, color: '#4A5565' }}>
                    <span className="font-semibold">Persistent Cookies:</span> Cookies that remain on your device for a fixed period or until you delete them manually.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);

