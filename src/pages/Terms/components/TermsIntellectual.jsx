import React from "react";
import { FaBalanceScale } from "react-icons/fa";
import { MdOutlinePrivacyTip } from "react-icons/md";

export const TermsIntellectual = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
    <div className="max-w-5xl mx-auto space-y-6">
      {/* INTELLECTUAL PROPERTY */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div
            className="text-white p-3 rounded-xl shrink-0 self-start sm:self-auto"
            style={{
              background: "linear-gradient(135deg, #00C950 0%, #00BC7D 100%)",
            }}
          >
            <FaBalanceScale size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
INTELLECTUAL PROPERTY RIGHTS
          </h2>
        </div>

        <div className="sm:ml-14">
          <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              12.1 Ownership: All Intellectual Property Rights in and to the Platform, including but not limited to:
               <br />
              (a) Source code, software, and algorithms;
               <br />
              (b) Databases, data structures, and metadata schemas;
               <br />
              (c) AI and machine learning models;
               <br />
              (d) Search logic, ranking algorithms, and matching systems;
               <br />
              (e) User interface and user experience designs;
               <br />
              (f) Workflows, processes, and methodologies;
               <br />
              (g) Trademarks, logos, brand names, and service marks;
               <br />
              (h) Content, documentation, and training materials;
               <br />
              (i) Trade secrets and proprietary information;
               <br />
              are and shall remain the exclusive property of SecurXpert Technologies Pvt. Ltd. or its licensors.
            </p>
             <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              12.2 No Transfer of Rights:
               <br />
              Nothing in these Terms shall be construed as transferring any Intellectual Property Rights to you. You do not acquire any ownership, licence, or rights in the Platform except the limited right to use the Platform in accordance with these Terms.
            </p>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              12.3 Restrictions:
              
              <br />
              You shall not, without prior written permission from GrabJobZ:
               <br />
              (a) Copy, reproduce, modify, or create derivative works of the Platform;
               <br />
              (b) Distribute, license, sell, resell, or commercially exploit the Platform;
<br />
              (c) Use the Platform to train, develop, or benchmark competing AI systems, products, or services;
               <br />
              (d) Clone, replicate, or recreate any functionality, databases, or workflows;
               <br />
              (e) Remove, alter, or obscure any proprietary notices or labels.
            </p>
             <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              12.4 Feedback: If you provide any feedback, suggestions, or ideas regarding the Platform ("Feedback"), you hereby grant GrabJobZ a perpetual, irrevocable, worldwide, royalty-free licence to use, modify, and incorporate such Feedback into the Platform without any obligation to you.
            </p>
          </div>
        </div>
      </div>

      {/* USER CONTENT SECTION */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#AD46FF] to-[#F6339A] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <MdOutlinePrivacyTip size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            USER CONTENT AND LICENCE GRANT
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FAF5FF] border border-[#F3E8FF] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              13.1 User Content: If you upload, submit, or transmit any content to the Platform, including but not limited to resumes, job postings, company profiles, or communications ("User Content"), you retain ownership of such User Content.
            </p>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              13.2 Licence Grant: By uploading User Content, you grant GrabJobZ a non-exclusive, worldwide, royalty-free, perpetual, irrevocable licence to:
               <br />
              (a) Host, store, and backup User Content;
               <br />
              (b) Process, index, and analyse User Content;
               <br />
              (c) Display and distribute User Content to authorised users;
               <br />
              (d) Use User Content to improve Platform operations and Services;
               <br />
              (e) Create aggregated and anonymised data derived from User Content.
            </p>
             <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              13.3 Representations: You represent and warrant that:
               <br />
              (a) You own or have the necessary rights to upload and share User Content;
               <br />
              (b) User Content does not infringe any third-party Intellectual Property Rights;
               <br />
              (c) User Content does not violate any applicable laws or these Terms;
               <br />
              (d) You have obtained all necessary consents from individuals whose Personal Data is included in User Content.
            </p>
             <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              13.4 Content Moderation: GrabJobZ reserves the right to remove, edit, or restrict access to any User Content that violates these Terms or applicable law, without prior notice.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);



