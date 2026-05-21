import React from "react";
import { FaBalanceScale } from "react-icons/fa";

export const TermsGovernance = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
    <div className="max-w-5xl mx-auto space-y-6">
      {/* GOVERNING LAW */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-[linear-gradient(135deg,#00C950_0%,#00BC7D_100%)] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <FaBalanceScale size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
          GOVERNING LAW AND DISPUTE RESOLUTION
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              23.1 Governing Law: These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              23.2 Jurisdiction: Subject to Section 23.3, the courts located at Hyderabad, Telangana, India shall have exclusive jurisdiction over all disputes arising out of or relating to these Terms or your use of the Platform.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              23.3 Arbitration: At GrabJobZ's sole discretion, any dispute, controversy, or claim arising out of or relating to these Terms may be referred to and finally resolved by arbitration in accordance with the Arbitration and Conciliation Act, 1996 (India).
                  <br />
              (a) The arbitration shall be conducted by a sole arbitrator appointed by GrabJobZ;
                  <br />
              (b) The seat and venue of arbitration shall be Hyderabad, Telangana, India;
                  <br />
              (c) The language of arbitration shall be English;
                  <br />
              (d) The arbitral award shall be final and binding on the parties.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              23.4 Amicable Resolution: Before initiating formal dispute resolution, the parties shall attempt to resolve disputes amicably through good faith negotiation for a period of thirty (30) days.
            </p>
          </div>
        </div>
      </div>

      {/* GENERAL PROVISIONS */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div
            className="text-white p-3 rounded-xl shrink-0 self-start sm:self-auto"
            style={{
              background: "linear-gradient(135deg, #4B5563 0%, #374151 100%)",
            }}
          >
            <FaBalanceScale size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            GENERAL PROVISIONS
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              24.1 Entire Agreement: These Terms, together with the Privacy Policy and Cookie Policy, constitute the entire agreement between you and GrabJobZ regarding your use of the Platform and supersede all prior agreements, representations, and understandings.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              24.2 Severability: If any provision of these Terms is held to be invalid, illegal, or unenforceable by a court of competent jurisdiction, such provision shall be modified to the minimum extent necessary to make it enforceable, or if modification is not possible, severed, and the remaining provisions shall continue in full force and effect.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              24.3 Waiver: No failure or delay by GrabJobZ in exercising any right, power, or remedy under these Terms shall operate as a waiver thereof. A waiver of any right on one occasion shall not be construed as a waiver of such right on any subsequent occasion.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              24.4 Assignment: You may not assign, transfer, or delegate any of your rights or obligations under these Terms without prior written consent from GrabJobZ. GrabJobZ may assign these Terms, in whole or in part, at any time without notice or consent.
            </p>    <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              24.5 Relationship of Parties: Nothing in these Terms shall be construed as creating a partnership, joint venture, agency, or employment relationship between you and GrabJobZ. Neither party has authority to bind the other.
            </p>    <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              24.6 Notices: All notices required or permitted under these Terms shall be in writing and sent to:
                  <br />
              (a) GrabJobZ: <a href="mailto:info@grabjobz.com" className="text-blue-600 hover:text-blue-700 underline transition-colors">info@grabjobz.com</a>
                  <br />
              (b) You: The email address associated with your account.
  <br />
              Notices shall be deemed delivered upon transmission (for email) or upon receipt (for physical mail).
            </p>    <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              24.7 Language: These Terms are drafted in English. In case of any conflict between the English version and any translation, the English version shall prevail.
            </p>    <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              24.8 Headings: Section headings are for convenience only and shall not affect the interpretation of these Terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);



