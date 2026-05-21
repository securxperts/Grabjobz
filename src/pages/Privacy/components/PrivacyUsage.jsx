import React from "react";
import { IoEyeOutline } from "react-icons/io5";
import { FiLock } from "react-icons/fi";
import { para, BulletList, SectionHeader } from "./Common";

export const PrivacyUsage = () => (
  <div className="space-y-6">
    <section>
      <SectionHeader
        icon={<IoEyeOutline size={18} />}
        title="HOW WE USE DATA"
        gradient="bg-gradient-to-r from-[#FF6900] to-[#FB2C36]"
      />
      <div className="sm:ml-14 space-y-6">
        <p className={para}>We use personal data to:</p>
        <BulletList color="#FF6900" items={[
          "Create and manage accounts", "Enable candidate sourcing and matching", "Recommend relevant jobs and candidates",
          "Verify users and prevent fraud", "Process payments and credits", "Provide customer support",
          "Improve algorithms and relevance", "Send alerts, notifications, and updates",
          "Comply with law enforcement or legal obligations", "Protect rights, safety, and security of GrabJobZ",
        ]} />
      </div>
    </section>

    <section>
      <SectionHeader
        icon={<FiLock size={18} />}
        title="AI MATCHING & AUTOMATED DECISIONING"
        gradient="bg-gradient-to-r from-[#2B7FFF] to-[#615FFF]"
      />
      <div className="sm:ml-14 space-y-4">
        <p className={para}>GrabJobZ uses AI-assisted sourcing, ranking, search intelligence, and matching systems.</p>
        <p className={para}>These tools help improve relevance but do not make final employment decisions. Final hiring decisions remain solely with employers or recruiters.</p>
        <p className={para}>We do not guarantee employment, interviews, hires, or candidate response rates.</p>
      </div>
    </section>

    <section>
      <SectionHeader
        icon={<IoEyeOutline size={18} />}
        title="SHARING OF DATA"
        gradient="bg-gradient-to-r from-[#AD46FF] to-[#F6339A]"
      />
      <div className="sm:ml-14 space-y-6">
        <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl p-5">
          <h3 className="font-semibold text-[#1E3A5F] mb-6">A. AUTHORIZED USERS</h3>
          <BulletList color="#2B7FFF" items={["Employers", "Recruiters", "Hiring managers", "Staffing partners"]} />
        </div>
        <div className="bg-[#FAF5FF] border border-[#F3E8FF] rounded-xl p-5">
          <h3 className="font-semibold text-[#1E3A5F] mb-6">B. SERVICE PROVIDERS</h3>
          <BulletList color="#AD46FF" items={["Cloud hosting providers", "CRM providers", "Analytics vendors", "Payment processors", "Communication platforms"]} />
        </div>
        <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-5">
          <h3 className="font-semibold text-[#1E3A5F] mb-6">C. LEGAL / COMPLIANCE DISCLOSURES</h3>
          <p className={para}>Where required by law, court order, regulation, fraud prevention, or to protect our rights.</p>
        </div>
        <div className="bg-[#FEF2F2] border border-[#FCE7F3] rounded-xl p-5">
          <h3 className="font-semibold text-[#1E3A5F] mb-6">D. CORPORATE TRANSACTIONS</h3>
          <p className={para}>In cases of merger, acquisition, restructuring, or sale of business / assets.</p>
        </div>
      </div>
      <p className={`${para} ml-12 mt-4`}>We do not sell personal data in violation of applicable law.</p>
    </section>
  </div>
);

