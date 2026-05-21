import React from 'react';



const companies = ['Google', 'Microsoft', 'Amazon', 'Meta', 'Stripe', ' Notion', 'Spotify', 'Shopify'];

export default function Companies() {
  return (
    <section className="w-full bg-[#EFF6FF] py-6 overflow-hidden border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="text-center mb-10">
          <h3 className="text-[#62748E] text-[16px] font-inter font-medium tracking-wide uppercase">Trusted by recruiters at</h3>
        </div>

        <div className="relative">
          <div className="flex w-max animate-scroll hover:pause-animation">
            {[...companies, ...companies].map((c, index) => (
              <button
                key={index}
                className="flex-shrink-0 mx-3 px-8 py-4 bg-white rounded-full shadow-md text-[#45556C] font-inter font-semibold text-sm hover:bg-[#1173DF] hover:text-white transition-all duration-300 cursor-pointer whitespace-nowrap"
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        
        @media (min-width: 768px) {
          .animate-scroll {
            animation: scroll 50s linear infinite;
          }
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
