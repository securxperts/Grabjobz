import React, { useState } from 'react';
import { FiPlus, FiMinus } from 'react-icons/fi';

const faqData = [
  {
    question: "How does GrabJobZ help candidates get interviews faster?",
    answer: "GrabJobZ uses AI-powered career matching, recruiter visibility optimization, and ATS resume enhancement to connect candidates with relevant job opportunities and improve interview conversion rates."
  },
  {
    question: "What is an ATS-friendly resume?",
    answer: "An ATS-friendly resume is optimized with the right keywords, formatting, and structure to pass Applicant Tracking Systems used by recruiters and hiring companies."
  },
  {
    question: "Is GrabJobZ free for job seekers?",
    answer: "Yes. Candidates can create profiles, build resumes, browse jobs, and apply to opportunities for free. Premium features will include advanced career insights, recruiter messaging, and AI automation tools."
  },
  {
    question: "How quickly can I start receiving interview calls?",
    answer: "Candidates with complete profiles and optimized resumes typically receive interview requests within one to two weeks, depending on industry demand and profile quality."
  },
  {
    question: "Are job listings verified on GrabJobZ?",
    answer: "Yes. Every employer and job listing undergoes a verification process to ensure candidates only apply to genuine and active hiring opportunities."
  }
];

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 bg-[#FFFFFF]">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10 space-y-4">
          <h2 className="text-3xl md:text-5xl  font-black text-[#042C53]">
            FREQUENTLY ASKED <span style={{ 
              background: 'linear-gradient(90deg, #185FA5 0%, #1867AB 7.14%, #176FB2 14.29%, #1777B8 21.43%, #167FBE 28.57%, #1588C5 35.71%, #1490CB 42.86%, #1398D2 50%, #11A1D8 57.14%, #0FA9DF 64.29%, #0DB2E5 71.43%, #0BBAEB 78.57%, #07C3F2 85.71%, #04CBF8 92.86%, #00D4FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>QUESTIONS</span>
          </h2>
          
        </div>

        {/* Accordion */}
        <div className="space-y-4 py-4">
          {faqData.map((item, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)]"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full px-8 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className={`text-lg font-bold transition-colors duration-300 ${activeIndex === index ? 'text-[#042C53]]' : 'text-[#042C53]'}`}>
                  {item.question}
                </span>
                <div className={`flex-shrink-0 ml-4 transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`}>
                  {activeIndex === index ? (
                    <FiMinus className="text-xl text-[#185FA5]" />
                  ) : (
                    <FiPlus className="text-xl text-[#185FA5]" />
                  )}
                </div>
              </button>
              
              <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-8 pb-8 text-[#4A5565] text-md leading-relaxed border-t border-gray-50 pt-4">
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
