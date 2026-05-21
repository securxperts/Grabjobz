import React from "react";
import { GoDatabase } from "react-icons/go";
import { BsFillPersonCheckFill } from "react-icons/bs";
import { para, BulletList, SectionHeader } from "./Common";

export const PrivacyCollection = () => (
  <div className="space-y-6">
    <section>
      <SectionHeader
        icon={<GoDatabase size={18} />}
        title="DATA WE COLLECT"
        gradient="bg-gradient-to-r from-[#AD46FF] to-[#F6339A]"
      />
      <div className="sm:ml-14 space-y-6">
        <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-5">
          <h3 className="font-semibold text-[#1E3A5F] mb-6">A. INFORMATION YOU PROVIDE DIRECTLY</h3>
          <BulletList
            items={[
              "Full name", "Email address", "Phone number", "Resume / CV", "Employment history",
              "Skills & certifications", "Education details", "Salary expectations", "Location preferences",
              "Job preferences", "Company profile details", "Billing information", "Support queries / communications"
            ]}
          />
        </div>
        <div className="bg-[#FAF5FF] border border-[#F3E8FF] rounded-xl p-5">
          <h3 className="font-semibold text-[#1E3A5F] mb-6">B. INFORMATION COLLECTED AUTOMATICALLY</h3>
          <BulletList color="#AD46FF" items={[
            "IP address", "Device identifiers", "Browser type and operating system",
            "Login activity and search behaviour", "Clickstream data and time spent on pages", "Cookies and tracking technologies",
          ]} />
        </div>
        <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-5">
          <h3 className="font-semibold text-[#1E3A5F] mb-6">C. INFORMATION FROM THIRD PARTIES</h3>
          <p className={`${para} mb-6`}>Where legally permitted, we may receive data from:</p>
          <BulletList color="#00C950" items={[
            "Public professional sources", "Employer references", "Recruitment partners",
            "Data enrichment vendors", "Social / professional networking sources", "Analytics providers",
          ]} />
          <p className={`${para} mt-4`}>We process such data only where lawful grounds exist.</p>
        </div>
      </div>
    </section>

    <section>
      <SectionHeader
        icon={<BsFillPersonCheckFill size={18} />}
        title="LEGAL BASIS FOR PROCESSING (GDPR)"
        gradient="bg-gradient-to-r from-[#00C950] to-[#00BC7D]"
      />
      <div className="sm:ml-14 space-y-6">
        <p className={para}>Where GDPR applies, we process data based on:</p>
        <BulletList color="#00C950" items={[
          "Consent", "Contract performance", "Legitimate interests", "Legal obligations", "Protection of vital interests",
        ]} />
      </div>
    </section>
  </div>
);

