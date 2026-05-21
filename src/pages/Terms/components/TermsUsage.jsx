import React from "react";
import { FaRegTimesCircle } from "react-icons/fa";
import { RxPerson } from "react-icons/rx";

export const TermsUsage = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
    <div className="max-w-5xl mx-auto space-y-6">
      {/* ACCEPTABLE USE SECTION */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#FB2C36] to-[#F6339A] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <FaRegTimesCircle size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            ACCEPTABLE USE POLICY
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FEF2F2] border border-[#FFE2E2] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              8.1 Permitted Use: You may use the Platform only for lawful purposes and in accordance with these Terms.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              8.2 Prohibited Activities: You shall not, directly or indirectly:
            </p>
               <br/>
            <div className="space-y-6 ml-4">
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (a) <strong>Data Harvesting:</strong> Scrape, crawl, spider, or use any automated means to access, extract, or collect data from the Platform without prior written authorisation;
              </p>
                 <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (b) <strong>Reverse Engineering:</strong> Reverse engineer, decompile, disassemble, or attempt to derive the source code, algorithms, or underlying structure of the Platform;
              </p>
                 <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (c) <strong>Unauthorised Access:</strong> Attempt to gain unauthorised access to any systems, servers, networks, or data associated with the Platform;
              </p>
                 <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (d) <strong>Automated Access:</strong> Use bots, scripts, or other automated tools to access or interact with the Platform without express written approval;
              </p>   <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (e) <strong>Misrepresentation:</strong> Post false, misleading, or fraudulent job listings, company information, or candidate profiles;
              </p>   <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (f) <strong>Spam and Harassment:</strong> Send unsolicited bulk communications, spam, or harass any candidates or users;
              </p>   <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (g) <strong>Discrimination:</strong> Use the Platform to discriminate against any candidate based on race, colour, religion, sex, sexual orientation, gender identity, national origin, disability, age, or any other characteristic protected under applicable law;
              </p>   <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (h) <strong>Data Resale:</strong> Harvest, compile, resell, license, or commercially exploit Candidate Data or any other data obtained through the Platform;
              </p>   <br/>   
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (i) <strong>Privacy Violations:</strong> Collect, store, or process Personal Data in violation of applicable data protection laws, including the Digital Personal Data Protection Act, 2023 (India) and GDPR;
              </p>   <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (j) <strong>Circumvention:</strong> Bypass, disable, or interfere with credit systems, usage limits, security features, or access controls;
              </p>   <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (k) <strong>Malicious Activities:</strong> Upload, transmit, or distribute any viruses, malware, or other malicious code;
              </p>   <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (l) <strong>Impersonation:</strong> Impersonate any person or entity or falsely represent your affiliation with any person or entity;
              </p>   <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (m) <strong>Competitive Use:</strong> Use the Platform to build, benchmark, or develop competing products, services, or datasets;
              </p>   <br/>
              <p className="text-sm sm:text-base leading-relaxed" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
                (n) <strong>Legal Violations:</strong> Engage in any activity that violates applicable laws, regulations, or industry standards.
              </p>   <br/>
            </div>
            <p className="text-sm sm:text-base leading-relaxed mb-6 mt-4" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              8.3 Monitoring and Enforcement: We reserve the right to monitor usage patterns and investigate suspected violations. Violations may result in:
                 <br />
              (a) Immediate suspension or termination of access;
                 <br />
              (b) Forfeiture of unused credits;
                 <br />
              (c) Legal action, including claims for damages and injunctive relief.
            </p>
          </div>
        </div>
      </div>

      {/* RECRUITER OBLIGATIONS SECTION */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#2B7FFF] to-[#615FFF] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <RxPerson size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            RECRUITER AND EMPLOYER OBLIGATIONS
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#EEF2FF] border border-[#E0E7FF] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              9.1 Lawful Use of Candidate Data: If you are a recruiter, employer, or staffing agency using the Platform, you agree to:
                 <br />
              (a) Use Candidate Data solely for legitimate recruitment and hiring purposes;
                 <br />
              (b) Not use Candidate Data for any purpose unrelated to genuine employment opportunities;
                 <br />
              (c) Maintain confidentiality of all Candidate Data accessed through the Platform;
                 <br />
              (d) Not share, transfer, or disclose Candidate Data to any third party without proper authorisation;
                 <br />
              (e) Delete or anonymise Candidate Data when retention is no longer necessary for the specified purpose.
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              9.2 Legal Compliance: You shall comply with all applicable laws, including but not limited to:
                 <br />
              (a) Labour and employment laws;
                 <br />
              (b) Anti-discrimination laws;
                 <br />
              (c) Data protection and privacy laws (including the Digital Personal Data Protection Act, 2023, and GDPR where applicable);
                 <br />
              (d) Communication laws (including regulations regarding unsolicited communications).
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              9.3 Lawful Basis for Contact: Where required by applicable law, you shall obtain appropriate lawful basis (including consent where necessary) before contacting candidates.
            </p>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              9.4 Job Posting Accuracy: All job postings must be accurate, genuine, and not misleading. You shall not post:
                 <br />
              (a) Fictitious or fraudulent job opportunities;
                 <br />
              (b) Jobs that discriminate against protected categories;
                 <br />
              (c) Opportunities involving illegal activities.
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              9.5 Indemnification: You agree to indemnify and hold harmless GrabJobZ against any claims, damages, or liabilities arising from your breach of the obligations set forth in this section.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);



