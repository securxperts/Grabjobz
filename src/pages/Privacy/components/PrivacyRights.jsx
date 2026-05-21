import React from "react";
import { MdOutlineShield } from "react-icons/md";
import { GoDatabase } from "react-icons/go";
import { BsFillPersonCheckFill } from "react-icons/bs";
import { BiCookie } from "react-icons/bi";
import { para, BulletList, SectionHeader } from "./Common";

export const PrivacyRights = () => (
  <div className="space-y-6">
    <section>
      <SectionHeader
        icon={<MdOutlineShield size={18} />}
        title="INTERNATIONAL TRANSFERS"
        gradient="bg-gradient-to-r from-[#00C950] to-[#00BC7D]"
      />
      <p className={`${para} sm:ml-14`}>
        Your data may be processed in India or other jurisdictions where our vendors operate. Where required, we use contractual and technical safeguards to protect your data.
      </p>
    </section>

    <section>
      <SectionHeader
        icon={<GoDatabase size={18} />}
        title="DATA RETENTION"
        gradient="bg-gradient-to-r from-[#FF6900] to-[#FB2C36]"
      />
      <div className="sm:ml-14 space-y-6">
        <p className={para}>We retain data only as long as necessary for:</p>
        <BulletList color="#FF6900" items={["Service delivery", "Legal compliance", "Dispute resolution", "Fraud prevention", "Business continuity"]} />
        <p className={para}>Inactive accounts may be archived or deleted at our discretion.</p>
      </div>
    </section>

    <section>
      <SectionHeader
        icon={<BsFillPersonCheckFill size={18} />}
        title="YOUR RIGHTS"
        gradient="bg-gradient-to-r from-[#F6339A] to-[#FF2056]"
      />
      <div className="sm:ml-14 space-y-6">
        <p className={para}>Subject to applicable law, users may request:</p>
        <BulletList color="#F6339A" items={["Access to personal data", "Correction of inaccurate data", "Deletion of personal data", "Restriction of processing", "Objection to processing", "Withdrawal of consent", "Data portability (where applicable)"]} />
        <p className={`${para} mt-4`}>Requests may be submitted to: <a href="mailto:info@grabjobz.com" className="text-blue-600 font-medium">info@grabjobz.com</a></p>
      </div>
    </section>

    <section>
      <SectionHeader
        icon={<BiCookie size={18} />}
        title="COOKIES"
        gradient="bg-gradient-to-r from-[#F0B100] to-[#FF6900]"
      />
      <div className="sm:ml-14 space-y-6">
        <p className={para}>We use cookies for:</p>
        <BulletList color="#F0B100" items={["Authentication and session continuity", "Analytics and personalisation", "Security"]} />
        <p className={para}>Please refer to our <a href="/cookie-policy" className="text-blue-600 font-medium">Cookie Policy</a> for full details.</p>
      </div>
    </section>
  </div>
);

