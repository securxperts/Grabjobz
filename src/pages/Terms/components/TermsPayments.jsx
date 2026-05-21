import React from "react";
import { FaFileAlt, FaBalanceScale } from "react-icons/fa";

export const TermsPayments = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
    <div className="max-w-5xl mx-auto space-y-6">
      {/* CREDIT SYSTEM SECTION */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#F0B100] to-[#FF6900] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <FaFileAlt size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            CREDIT SYSTEM AND USAGE
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#FEFCE8] border border-[#FEF08A] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
5.1 Credit-Based Model: Access to certain Platform features and Services operates on a credit-based system. Credits are consumed upon usage of specific activities, which may include but are not limited to:
              <br />
              (a) Search sessions;
                  <br />
              (b) Edit sessions;
                  <br />
              (c) Contact reveals;
                  <br />
              (d) Data exports;
              <br />
              (e) Premium features and tools.
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
5.2 Credit Validity: Unless otherwise specified at the time of purchase:
                 <br />
              (a) Credits are valid for a period of twelve (12) months from the date of purchase;
                 <br />
              (b) Unused credits shall automatically expire at the end of the validity period;
                 <br />
              (c) Expired credits are non-refundable and shall not be reinstated.
            </p> 
              <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
5.3 Non-Transferability: Credits are non-transferable and cannot be:
                 <br />
              (a) Transferred to another account or user;
                 <br />
              (b) Exchanged for cash or monetary value;
                 <br />
              (c) Combined with credits from other accounts.
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
5.4 Credit Depletion: We are not obligated to notify you when your credits are running low or about to expire. It is your responsibility to monitor your credit balance and usage.
            </p>
          </div>
        </div>
      </div>

      {/* PRICING & REFUND SECTION */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#00C950] to-[#00BC7D] text-white p-3 rounded-xl shrink-0 self-start sm:self-auto">
            <FaBalanceScale size={18} />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{  fontWeight: 700, fontStyle: 'Bold', color: '#1E3A5F' }}>
            PRICING AND PAYMENT
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-5 sm:p-6">
           
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
6.1 Pricing: All fees, charges, and pricing for Services are as displayed on the Platform at the time of purchase. Prices are subject to change at any time with reasonable notice, provided that such changes shall not affect orders already confirmed and paid for.              </p>     <br />
            <p className="text-sm sm:text-base leading-relaxed mt-4" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>

6.2 Taxes and Additional Charges: Unless explicitly stated otherwise, all prices are exclusive of:
                 <br />
              (a) Goods and Services Tax (GST) as applicable under Indian law;
                 <br />
              (b) Value Added Tax (VAT) or other indirect taxes applicable in your jurisdiction;
                 <br />
              (c) Banking charges, payment gateway fees, and currency conversion charges;
                 <br />
              (d) Foreign exchange charges for international transactions.
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mt-4" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
6.3 Payment Methods: Payments shall be made through the payment methods available on the Platform. By providing payment information, you represent and warrant that you are authorised to use the payment method provided.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mt-4" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
6.4 Payment Processing: Payments are processed through third-party payment gateways, and your use of such services is subject to their respective terms and conditions. GrabJobZ does not store your complete payment card or banking details.
            </p>
                <br />
            <p className="text-sm sm:text-base leading-relaxed mt-4" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
6.5 Invoice and Receipts: Tax invoices and payment receipts shall be provided in accordance with applicable laws upon successful payment.       
     </p>
              </div>
        </div>
      </div>

      {/* REFUND AND CANCELLATION POLICY SECTION */}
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
            REFUND AND CANCELLATION POLICY
          </h2>
        </div>

        <div className="sm:ml-14 space-y-6">
          <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-5 sm:p-6">
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              7.1 General Policy: Unless mandated by applicable law or expressly approved in writing by GrabJobZ:
                 <br />
              (a) All purchases are final and non-refundable;
                 <br />
              (b) Credits once purchased are non-refundable;
                 <br />
              (c) Expired credits shall not be refunded or reinstated;
                 <br />
              (d) Partial usage of Services does not entitle you to a refund for the unused portion.
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              7.2 Exceptions: Refunds may be considered at the sole discretion of GrabJobZ in the following circumstances:
                 <br />
              (a) Technical failure attributable solely to GrabJobZ preventing access to purchased Services;
                 <br />
              (b) Duplicate payment due to technical error;
                 <br />
              (c) Significant deviation from advertised Services not remedied within a reasonable time.
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              7.3 Refund Process: To request a refund under the exceptions stated above:
                 <br />
              (a) Submit a written request to <a href="mailto:info@grabjobz.com" className="text-blue-600 hover:text-blue-700 underline transition-colors">info@grabjobz.com</a> within seven (7) days of purchase;
                 <br />
              (b) Provide relevant details including order ID, payment reference, and nature of the issue;
                 <br />
              (c) Refund requests shall be processed within fifteen (15) working days of approval.
            </p>
               <br/>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{  fontWeight: 400, fontStyle: 'Regular', color: '#4A5565' }}>
              7.4 Statutory Rights: Nothing in this section shall affect your statutory rights under the Consumer Protection Act, 2019 (India), or equivalent consumer protection legislation in your jurisdiction, where applicable.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);



