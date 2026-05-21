import React from "react";
import { RxPerson } from "react-icons/rx";

export const TermsAccount = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
    <div className="max-w-5xl mx-auto space-y-6">
      {/* ELIGIBILITY SECTION */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div
            className="text-white p-3 rounded-xl shrink-0 self-start sm:self-auto"
            style={{
              background: "linear-gradient(135deg, #FF6900 0%, #FB2C36 100%)",
            }}
          >
            <RxPerson size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            ELIGIBILITY
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FFF7ED] border border-[#FFEDD4] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              3.1 To use the Platform, you must:
              
              <br />
              (a) Be at least eighteen (18) years of age or the age of legal majority in your jurisdiction, whichever is higher;
              
              <br />
              (b) Have the legal capacity and authority to enter into a binding contract;
              
              <br />
              (c) Not be prohibited from using recruitment tools or platforms under any applicable law;
              
              <br />
              (d) If acting on behalf of an organisation, have the authority to bind such organisation to these Terms.
            </p>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              <br />
            
              3.2 By using the Platform, you represent and warrant that you meet all eligibility requirements stated herein.
            </p>
          </div>
        </div>
      </div>

      {/* ACCOUNT REGISTRATION & SECURITY SECTION */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div
            className="text-white p-3 rounded-xl shrink-0 self-start sm:self-auto"
            style={{
              background: "linear-gradient(135deg, #9333EA 0%, #7C3AED 100%)",
            }}
          >
            <RxPerson size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            ACCOUNT REGISTRATION AND SECURITY
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FAF5FF] border border-[#F3E8FF] rounded-xl p-5 sm:p-6">
            
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              4.1 Registration Requirements: To access certain features of the Platform, you must create an account by providing accurate, current, and complete information as requested during the registration process.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              4.2 Accuracy of Information: You agree to maintain and promptly update your account information to keep it accurate, current, and complete.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              4.3 Credential Security: You are solely responsible for:
              
              <br />
              (a) Maintaining the confidentiality of your login credentials;
              
              <br />
              (b) All activities that occur under your account;
              
              <br />
              (c) Immediately notifying us at <a href="mailto:info@grabjobz.com" className="text-blue-600 hover:text-blue-700 underline transition-colors">info@grabjobz.com</a> of any unauthorised access or security breach.
            </p>
            <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              4.4 Account Restrictions: You shall not:
              <br />
              (a) Share your account credentials with any third party;
              <br />
              (b) Create multiple accounts for fraudulent purposes;
               <br />
              (c) Use another person's account without authorisation;
               <br />
              (d) Transfer or sell your account to any third party.
            </p>
            <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
4.5 Suspension and Termination: We reserve the right to suspend, disable, or terminate your account at any time, with or without notice, for any reason, including but not limited to:
              <br />
              (a) Violation of these Terms;
              <br />
              (b) Suspected fraudulent, abusive, or illegal activity;
              <br />
              (c) Non-payment of applicable fees;
              <br />
              (d) Requests from law enforcement or government agencies;
              <br />
              (e) Extended periods of inactivity.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);



