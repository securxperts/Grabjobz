import React, { useEffect } from "react";
import { TermsIntro } from "./components/TermsIntro";
import { TermsAccount } from "./components/TermsAccount";
import { TermsPayments } from "./components/TermsPayments";
import { TermsUsage } from "./components/TermsUsage";
import { TermsDisclaimers } from "./components/TermsDisclaimers";
import { TermsIntellectual } from "./components/TermsIntellectual";
import { TermsPrivacy } from "./components/TermsPrivacy";
import { TermsLiability } from "./components/TermsLiability";
import { TermsLegal } from "./components/TermsLegal";
import { TermsGovernance } from "./components/TermsGovernance";
import { TermsCompliance } from "./components/TermsCompliance";
import { TermsFinal } from "./components/TermsFinal";

export const metadata = {
  title: 'Terms of Service – User Agreement | GrabJobZ',
  description: "Read GrabJobZ's terms of service to understand your rights and responsibilities when using our AI recruitment platform. Clear, fair, and legally binding agreements.",
  keywords: 'terms of service, user agreement, terms and conditions, legal agreement',
}

export default function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white font-inter text-gray-700">
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="keywords" content={metadata.keywords} />
      <div className="w-full space-y-6">
        <TermsIntro />
        <TermsAccount />
        <TermsPayments />
        <TermsUsage />
        <TermsDisclaimers />
        <TermsIntellectual />
        <TermsPrivacy />
        <TermsLiability />
        <TermsLegal />
        <TermsGovernance />
        <TermsCompliance />
        <TermsFinal />
      </div>
    </div>
  );
}