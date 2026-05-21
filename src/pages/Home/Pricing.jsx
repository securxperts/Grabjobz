import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheck } from 'react-icons/fa';
import { LuSparkles } from "react-icons/lu";

function PricingCard({ plan, price, prices, description, features, isPopular, index, isVisible }) {
  const navigate = useNavigate();
  return (
    <div 
      className={`relative rounded-2xl p-8 transition-all duration-700 transform ${isVisible ? 'opacity-100 translate-y-0 lg:scale-[1.03]' : 'opacity-0 translate-y-12 scale-100'} ${isPopular
        ? 'bg-gradient-to-br from-blue-600 to-blue-500 text-white shadow-2xl mt-4 lg:-mt-4'
        : 'bg-white border border-gray-200 shadow-lg hover:bg-blue-50 hover:border-blue-300'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {isPopular && (
        <div className="absolute" style={{ 
            top: '-20.56px',
            left: '170.61px',
            width: '135.6822838031829px',
            height: '32.017918214354005px',
            transform: 'rotate(-12deg)',
            opacity: 1
          }}>
          <div className="text-white text-xs font-semibold rounded-full w-full h-full flex items-center justify-center" style={{ 
            background: 'linear-gradient(90deg, #FDC700 0%, #FF6900 100%)',
            boxShadow: '0px 5.56px 8.34px -5.56px #0000001A, 0px 13.89px 20.84px -4.17px #0000001A',
            borderRadius: '23310018px'
          }}>
            <LuSparkles className="mr-1" /> Most Popular
          </div>
        </div>
      )}

      <h3 className={`text-2xl font-bold mb-3 ${isPopular ? 'text-white' : 'text-gray-900'}`}>
        {plan}
      </h3>

      <p className={`text-sm mb-4 ${isPopular ? 'text-blue-100' : 'text-gray-600'} ${plan === 'Starter Plan' ? 'mb-9' : ''}`}>
        {description}
      </p>

      <div className="mb-6">
        <div>
          <span className={`text-4xl font-bold ${isPopular ? 'text-white' : 'text-gray-900'}`}>
            ${price}
          </span>

          {prices && (
            <div className={`text-sm mt-1 font-medium ${isPopular ? 'text-blue-100' : 'text-blue-600'}`}>
              {prices}
            </div>
          )}
        </div>
      </div>

      <button 
        onClick={() => {
          navigate('/contact');
          window.scrollTo(0, 0);
        }}
        className={`w-full font-semibold py-3 rounded-lg mb-8 transition ${isPopular
        ? 'bg-white text-blue-600 hover:bg-blue-50'
        : 'bg-gray-900 text-white hover:bg-gray-800'
        }`}>
        Get Started
      </button>

      <div className="space-y-4">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <FaCheck className={`flex-shrink-0 mt-1 ${isPopular ? 'text-blue-100' : 'text-green-500'}`} />
            <span className={`text-sm ${isPopular ? 'text-blue-50' : 'text-gray-700'}`}>
              {feature}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Pricing() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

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

  const plans = [
    // ... same plans as before
    {
      plan: 'Starter Plan',
      price: '269',
      prices: '$0.0269/credit',
      description: 'Startups & small hiring teams',
      
      isPopular: false,
      isEnterprise: false,
      features: [
        '10,000 AI Credits ',
        'Access to 500M+ global candidate profiles',
        'AI-powered concept-based search (better than keyword search) ',
        'Find relevant candidates in under 60 seconds',
        'Contact unlocks (Email & Phone)',
        'Excel export support',
        '1 Year credit validity',
        'Email support'
      ]
    },
    {
      plan: 'Professional Plan',
      price: '3,639 ',
      prices:'$0.0182/credit',
      description: 'Recruitment agencies & high-volume hiring teams',
      isPopular: false,
      isEnterprise: false,
      features: [
        '200,000 AI Credits ',
        'Everything in Growth Plan',
        'High-volume sourcing at scale',
        'Multi-role & multi-client hiring support ',
        'Faster hiring cycle & reduced time-to-fill ',
        'Lower sourcing cost per hire',
        'Team collaboration & shared usage ',
        'Dedicated account assistance', 
        '1 Year credit validity '  
      ]
    },
    {
      plan: 'Growth Plan',
      price: '1049',
      prices:'$0.0210/credit',
      description: 'Growing companies & consistent hiring',
      isPopular: true,
      isEnterprise: false,
      features: [
        'Everything in Starter Plan',
        'Lower cost per credit for better ROI ',
        'Bulk candidate sourcing for multiple roles',
        'Faster shortlisting & pipeline building',
        'Smart sourcing for niche & hard-to-fill roles',
        'Priority email support',
        '1 Year credit validity '
      ]
    },
    {
      plan: 'Enterprise Plan',
      price: '7,849',
      prices:'$0.0157/credit',
      description: ' Enterprises & large-scale hiring operations ',
      isPopular: false,
      isEnterprise: true,
      features: [
        '500,000 AI Credits',
        'Everything in Professional Plan ',
        'Lowest cost per credit (maximum savings) ',
        'Dedicated account manager',
        'API / ATS integration support ',
        'Multi-user access & role controls',
        'SLA-based priority support',
        'White-label solutions available',
        'Custom hiring workflows & automation',
        '1 Year credit validity'
      ]
    }
  ];

  return (
    <section ref={sectionRef} className="py-10 bg-gray-50 overflow-hidden">
      <div className="max-w-[1800px] mx-auto w-full px-6 md:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
           SIMPLE, TRANSPARENT PRICING
          </h2>
          <p className="text-gray-600 text-lg">
            Flexible pricing for every hiring team. No hidden fees. Cancel anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          {plans.map((plan, idx) => (
            <PricingCard
              key={idx}
              index={idx}
              isVisible={isVisible}
              plan={plan.plan}
              price={plan.price}
              prices={plan.prices}
              description={plan.description}
              features={plan.features}
              isPopular={plan.isPopular}
              isEnterprise={plan.isEnterprise}
            />
          ))}
        </div>


        {/* View Full Details Link */}
        <div className="text-center">
          <button
            onClick={() => {
              navigate('/contact');
              window.scrollTo(0, 0);
            }}
            className="text-black bg-white font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
            Contact Sales 
          </button>
        </div>
      </div>
    </section>
  );
}
