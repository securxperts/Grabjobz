import React from 'react';
import Hero from './Hero';
import SourcingFeatures from './features/Sourcing';
import ToolkitFeatures from './features/Toolkit';
import Hiring from './Hiring';
import Product from './Howitworks';


import Steps from './Process';
import Action from './Producttour';
import Pricing from './Pricing';
import WhatItIs from './Whatitis';
import FAQ from './Faq';
import CTA from './Cta';

export const metadata = {
  title: 'AI Recruitment Software – Hire Top Talent | GrabJobZ',
  description: 'GrabJobZ is an AI recruitment platform trusted by 500K+ companies. Source, screen & hire qualified candidates 10x faster from a 500M+ global talent database.',
  keywords: 'AI recruitment software, hire top talent, AI hiring platform',
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="keywords" content={metadata.keywords} />
      <Hero />
      <Hiring />
      <WhatItIs />
      <Product />
      <SourcingFeatures />
      <ToolkitFeatures hideHeader={true} />
      <Steps />
      <Action />
      <Pricing />
      <CTA />
      <FAQ />
    </div>
  );
}
