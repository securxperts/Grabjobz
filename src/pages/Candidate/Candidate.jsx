import React from 'react'
import Banner from './Banner'
import Scroller from './Scroller'
import WhyChoose from './whychoose'
import Optimization from './Optimization'
import Howitworks from './Howitworks'
import Opportunities from './Opportunities'
import Stories from './Stories'
import Faq from './Faq'
import Pricing from './Pricing'
import Cta from './Cta'



export const metadata = {
    title: 'Find Jobs Fast with AI Job Matching | GrabJobZ',
    description: 'Get discovered by 10,000+ hiring companies on GrabJobZ. Our AI job matching connects candidates with the right opportunities faster than any job portal.',
    keywords: 'AI Job Matching, GrabJobZ, GrabJobZ Candidate, Find Jobs Fast, Job Portal',
}

const CandidateHome = () => {
    return (
        <div className="min-h-screen bg-white">
            <title>{metadata.title}</title>
            <meta name="description" content={metadata.description} />
            <meta name="keywords" content={metadata.keywords} />
            <Banner />
            <Scroller />
            <WhyChoose />
            <Optimization />
            <Howitworks />
            <Opportunities />
            <Stories />
            <Faq />
            <Pricing />
            <Cta />
        </div>
    )
}

export default CandidateHome;