import React from "react";
import { MdOutlineShield } from "react-icons/md";
import { para, BulletList, SectionHeader } from "./Common";

export const PrivacyHero = () => (
  <>
    <div
      className="w-full pt-28 pb-8 sm:pt-32 sm:pb-12 lg:pt-40 lg:pb-16"
      style={{
        background: "linear-gradient(135deg, rgba(0, 128, 255, 0.05) 0%, rgba(239, 246, 255, 0.5) 50%, #FFFFFF 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-[#1E3A5F] mb-6 tracking-tight">
            GRABJOBZ PRIVACY POLICY
          </h1>
          <p className={para}>GrabJobZ – A Product of SecurXpert Technologies Pvt. Ltd.</p>
          <p className={para}>Effective Date: 28 April 2026 | Last Updated: 28 April 2026</p>
        </div>
      </div>
    </div>

    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 sm:pb-8 space-y-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <p className={para}>
          GrabJobZ is a product owned and operated by SecurXpert Technologies Pvt. Ltd.(“GrabJobZ”, “Company”, “we”, “us”, “our”). We are committed to protecting your privacy and processing personal data lawfully, fairly, and transparently.
        </p>
        <p className={para}>
          This Privacy Policy explains how we collect, use, store, disclose, and protect personal data when you access or use our platform, website, applications, APIs, and related services.
        </p>
        <p className={para}>By using our Platform, you acknowledge that you have read and understood this Privacy Policy.</p>
      </div>

      <section className="mt-3 sm:mt-4">
        <SectionHeader
          icon={<MdOutlineShield size={18} />}
          title="WHO WE SERVE"
          gradient="bg-gradient-to-r from-[#F6339A] to-[#FF2056]"
        />
        <div className="sm:ml-14 space-y-6 ">
          <p className={`${para} mb-6`}>This Platform is intended for:</p>
          <BulletList
            items={[
              "Job seekers / candidates",
              "Recruiters",
              "Employers / hiring companies",
              "Staffing agencies",
              "Corporate users",
              "Website visitors",
            ]}
          />
        </div>
      </section>
    </div>
  </>
);

