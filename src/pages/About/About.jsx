import React from 'react';
import Hero from './Hero';
import Ourstory from './Ourstory';
import Ai from './Ai';
import Toolkit from './Toolkit';
import Candidate from './Candidate';
import Recruiter from './Recruiter';
import Cta from './Cta';


export const metadata = {
  title: 'About GrabJobZ – AI-Powered Hiring Platform',
  description: 'Learn how GrabJobZ is transforming global hiring with AI. We help 500K+ recruiters source, screen & engage top talent from a 500M+ candidate database worldwide.',
  keywords: 'AI hiring platform,cruitment automation company, about GrabJobZ',
}
export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="keywords" content={metadata.keywords} />
      <Hero />
      <Ourstory />
      <Ai />
      <Toolkit />
      <Candidate />
      <Recruiter />
      <Cta />
    </div>
  );
}
