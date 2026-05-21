import React, { useState, useEffect, useRef } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';

function FAQItem({ question, answer, isOpen, toggle, index, isVisible }) {
  return (
    <div 
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <button
        onClick={toggle}
        className="w-full py-6 px-6 flex items-center justify-between  text-left border-b border-[#E2E8F0]"
      >
        <span className="text-md font-semibold text-[#0B1F44]">{question}</span>
        <div className={`flex-shrink-0 ml-4 faq-icon-container ${isOpen ? 'is-open' : ''} w-6 h-6 bg-[#F1F5F9] rounded-full flex items-center justify-center`}>
          {isOpen ? (
            <FaMinus className="h-2 w-2 text-[#0B1F44]" />
          ) : (
            <FaPlus className="h-2 w-2 text-[#0B1F44]" />
          )}
        </div>
      </button>
      {isOpen && (
        <div className="px-6 pb-6 animate-fade-in">
          <p className="text-[#0B1F44] leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const faqs = [
    {
      question: 'Is GrabJobZ better than LinkedIn or job portals?',
      answer: 'Yes. GrabJobZ combines AI sourcing, contact data, and outreach automation in one platform.'
    },
    {
      question: 'How does AI candidate matching work?',
      answer: 'It uses semantic AI search to understand job intent, skills, and experience—not just keywords.'
    },
    {
      question: 'Is candidate data compliant?',
      answer: 'Yes. All data follows GDPR, CCPA, and global compliance standards.'
    },
    {
      question: 'Do plans include candidate unlock limits?',
      answer: 'Starter & Growth have limits. Pro & Enterprise offer unlimited candidate access.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes. You can start free without a credit card.'
    },
    {
      question: 'What integrations are available?',
      answer: 'Supports ATS (Greenhouse, Lever, Workday) and CRMs (Salesforce, HubSpot) along with tools like Slack, Gmail, and Outlook.'
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-white overflow-hidden">
      <div className="max-w-[1800px] mx-auto w-full px-6 md:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <h2 className="text-5xl font-bold text-[#0B1F44]">
            FREQUENTLY ASKED
            <span className="block mt-2">QUESTIONS</span>
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto bg-white rounded-lg overflow-hidden shadow-sm">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              index={index}
              isVisible={isVisible}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              toggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

