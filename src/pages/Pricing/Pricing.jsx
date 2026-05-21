import React from 'react';
import Hero from './Hero';
import PricingPlans from './PricingPlans';
import ValueStrip from './ValueStrip';
import HiringStats from './HiringStats';
import FinalCta from './FinalCta';

export const metadata = {
  title: 'AI Recruitment Software Pricing Plans | GrabJobZ',
  description: 'Compare GrabJobZ pricing plans Starter at $199, Growth at $949, Professional at $3,399, and Enterprise at $7,499. Flexible AI hiring plans with no hidden fees.',
  keywords: 'recruitment software pricing, AI hiring tool cost, talent sourcing plans',
}

export default function Pricing() {
  return (
    <div className="min-h-screen">
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="keywords" content={metadata.keywords} />
      <Hero />
      <PricingPlans />
      <ValueStrip />
      <HiringStats />
      <FinalCta />
    </div>
  );
}
