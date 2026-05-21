import React from "react";
import { CookieIntro } from "./components/CookieIntro";
import { CookieList } from "./components/CookieList";
import { CookieCompliance } from "./components/CookieCompliance";
import { CookieControl } from "./components/CookieControl";
import { CookieSecurity } from "./components/CookieSecurity";
import { CookiePolicyInfo } from "./components/CookiePolicyInfo";
import { CookieLegalFooter } from "./components/CookieLegalFooter";

export const metadata = {
  title: 'Cookie Policy – How We Use Cookies | GrabJobZ',
  description: 'Find out how GrabJobZ uses cookies to improve your experience. Learn which cookies we use, why we use them, and how to manage or disable them at any time.',
  keywords: 'cookie policy, how we use cookies, cookie consent, manage cookies',
}

const Cookie = () => {
  return (
    <div className="min-h-screen text-gray-700 bg-white font-inter">
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="keywords" content={metadata.keywords} />
      <CookieIntro />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-0 pb-8 sm:pb-12 lg:pb-16 space-y-6">
        <CookieList />
        <CookieCompliance />
        <CookieControl />
        <CookieSecurity />
        <CookiePolicyInfo />
        <CookieLegalFooter />
      </div>
    </div>
  );
};

export default Cookie;