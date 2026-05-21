import React, { useState, useEffect, useRef } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const faqData = [
  {
    question: 'How does AI-powered candidate matching work?',
    answer: 'GrabJobZ uses advanced AI and machine learning models trained on millions of successful hiring outcomes to identify candidates based on skills, experience, industry fit, seniority, and hiring relevance — not just keyword matching.'
  },
  {
    question: 'How quickly can recruiters start receiving candidate matches?',
    answer: 'Most recruiters receive their first qualified candidate shortlist within seconds of posting a role or starting a talent search'
  },
  {
    question: 'Are candidate profiles verified?',
    answer: 'Yes. Candidate profiles are cross-verified using multiple professional data sources to validate work history, skills, and contact information accuracy.'
  },
  {
    question: 'Does GrabJobZ integrate with ATS and CRM platforms?',
    answer: 'Yes. GrabJobZ integrates with major ATS platforms including Greenhouse, Lever, Workday, and BambooHR, along with CRM integrations such as Salesforce and HubSpot.'
  },
  {
    question: 'How does subscription billing work?',
    answer: 'All standard plans are billed monthly with flexible upgrades, downgrades, or cancellations anytime. Enterprise plans include customized annual billing options.'
  },
  {
    question: 'What customer support options are available?',
    answer: 'Starter plans include email support, while Professional, Growth, and Enterprise plans offer priority support, onboarding assistance, and dedicated success management.'
  },
  {
    question: 'Is there a free trial available?',
    answer: 'Yes. Recruiters can start with a free trial to explore AI candidate search, recruitment automation, and outreach tools before upgrading to a paid plan.'
  },
];

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section 
      ref={sectionRef}
      className="py-[60px] lg:py-[60px] px-6 bg-gradient-to-b from-[#F8FAFC] to-[#FFFFFF] overflow-hidden"
    >
      <div className="max-w-[800px] mx-auto">
        <div className={`text-center mb-16 md:mb-10 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-[36px] md:text-[44px] font-bold text-[#0F172B] mb-3 tracking-tight uppercase">Frequently Asked Questions</h2>
          <p className="text-[18px] text-[#45556C] font-medium">Everything you need to know about GrabJobZ</p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div 
              key={index}
              className={`bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden transition-all duration-500 shadow-sm hover:shadow-md
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between group"
              >
                <span className={`text-[16px] md:text-[18px] font-bold transition-colors ${activeIndex === index ? 'text-[#1877F2]' : 'text-[#0b3b66] group-hover:text-[#1877F2]'}`}>
                  {item.question}
                </span>
                <div className={`faq-icon-container ${activeIndex === index ? 'is-open' : ''}`}>
                  {activeIndex === index ? <FiChevronUp className="w-5 h-5 text-[#1877F2]" /> : <FiChevronDown className="w-5 h-5 text-[#45556C]" />}
                </div>
              </button>
              
              <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${activeIndex === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-6 pb-6 text-gray-500 leading-relaxed text-base md:text-[16px] border-t border-gray-50 pt-4">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
