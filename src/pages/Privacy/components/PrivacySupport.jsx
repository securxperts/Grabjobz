import React from "react";
import { FiLock } from "react-icons/fi";
import { BsFillPersonCheckFill } from "react-icons/bs";
import { FaCheck, FaEnvelope } from "react-icons/fa";
import { para, BulletList, SectionHeader } from "./Common";

export const PrivacySupport = () => (
  <div className="space-y-6 pb-12">
    <section>
      <SectionHeader
        icon={<FiLock size={18} />}
        title="SECURITY"
        gradient="bg-gradient-to-r from-[#2B7FFF] to-[#615FFF]"
      />
      <div className="sm:ml-14 space-y-6">
        <p className={para}>We implement commercially reasonable safeguards including:</p>
        <BulletList color="#2B7FFF" items={["Encryption", "Access controls and role-based permissions", "Monitoring", "Secure hosting"]} />
        <p className={`${para} mt-4`}>No system is 100% secure. Users share data at their own risk.</p>
      </div>
    </section>

    <section>
      <SectionHeader
        icon={<BsFillPersonCheckFill size={18} />}
        title="CHILDREN"
        gradient="bg-gradient-to-r from-[#FF6900] to-[#FB2C36]"
      />
      <p className={`${para} sm:ml-14`}>Our Platform is not intended for persons below the legal working age.</p>
    </section>

    <section>
      <SectionHeader
        icon={<FaCheck size={18} />}
        title="CHANGES TO THIS POLICY"
        gradient="bg-gradient-to-r from-[#AD46FF] to-[#F6339A]"
      />
      <p className={`${para} sm:ml-14`}>We may update this Privacy Policy at any time. Continued use of the Platform constitutes acceptance of the updated policy. We recommend reviewing this page periodically.</p>
    </section>

    <section className="bg-gradient-to-br from-[rgba(0,128,255,0.05)] to-[rgba(30,58,95,0.05)] border border-[#0080FF33] rounded-2xl p-6">
      <SectionHeader
        icon={<FaEnvelope size={18} />}
        title="CONTACT US"
        bgStyle={{
          background: "linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)"
        }}
      />
      <div className="sm:ml-14 space-y-6">
        <p className={para}>For any privacy-related queries or to exercise your rights, please reach us at:</p>
        <div className="space-y-6">
          <p className={para}><strong>GrabJobZ – Privacy Office</strong></p>
          <p className={para}><strong>SecurXpert Technologies Pvt. Ltd.</strong></p>
          <p className={para}>Email: <a href="mailto:info@grabjobz.com" className="text-blue-600 font-semibold">info@grabjobz.com</a></p>
          <p className={para}><strong>Phone:</strong> +91 79932 56679</p>
          <p className={`${para} pt-4 border-t border-[#0080FF33]`}>© 2026 GrabJobZ – SecurXpert Technologies Pvt. Ltd. All rights reserved.</p>
        </div>
      </div>
    </section>
  </div>
);

