import React from 'react';
import Hero from './Hero';
import Companies from './Companies';
import Whychooseus from './Whychooseus';
import Results from './Results';
import HowItWorks from './Howitworks';
import Features from './Features';
import Industries from './Industries';
import Pricing from './Pricing';
import Stories from './Stories';
import Faq from './Faq';
import Cta from './Cta';

export const metadata = {
  title: 'AI Candidate Sourcing Tool for Recruiters | GrabJobZ',
  description: 'Find qualified candidates in 60 seconds with GrabJobZ AI sourcing. Access 500M+ profiles, verified contact data, and automated outreach built for recruiters.',
  keywords: 'AI candidate sourcing,  recruitment tool for recruiters, Talent sourcing software',
}

export default function HomePage() { 
  return (
    <div className="min-h-screen bg-white">
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="keywords" content={metadata.keywords} />
      <Hero />
      <Companies />
      <Whychooseus />
      <Results />
      <HowItWorks />
      <Features />
      <Industries />
      <Pricing />
      <Stories />
      <Faq />
      <Cta />
    </div>
  );
}
