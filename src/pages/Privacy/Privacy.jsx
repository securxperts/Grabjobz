import React from "react";
import { PrivacyHero } from "./components/PrivacyHero";
import { PrivacyCollection } from "./components/PrivacyCollection";
import { PrivacyUsage } from "./components/PrivacyUsage";
import { PrivacyRights } from "./components/PrivacyRights";
import { PrivacySupport } from "./components/PrivacySupport";

export const metadata = {
  title: 'Privacy Policy – Your Data Rights | GrabJobZ',
  description: 'Learn how GrabJobZ collects, uses, and protects your personal data. Our privacy policy is fully compliant with GDPR, CCPA, and global data protection regulations.',
  keywords: 'privacy policy, data protection, GDPR compliance, CCPA',
}

export default function Privacy() {
  return (
    <div className="min-h-screen text-gray-700 font-inter">
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="keywords" content={metadata.keywords} />
      <PrivacyHero />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-0 pb-8 sm:pb-12 lg:pb-16 space-y-6">
        <PrivacyCollection />
        <PrivacyUsage />
        <PrivacyRights />
        <PrivacySupport />
      </div>
    </div>
  );
}