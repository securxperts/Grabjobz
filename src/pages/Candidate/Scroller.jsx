import React from 'react';

const categories = [
  'Freshers',
  'IT Jobs',
  'Finance',
  'Engineering',
  'Accounts',
  'HR',
  'Marketing',
  'Design',
  'Healthcare',
  'Remote Jobs',

];
const Scroller = () => {
  return (
    <div className="w-full bg-gradient-to-r from-gray-100 to-gray-200 py-6 overflow-hidden">
      <div className="relative">
        <div className="flex w-max animate-scroll hover:pause-animation">
          {[...categories, ...categories].map((category, index) => (
            <button
              key={index}
              className="flex-shrink-0 mx-3 px-6 py-3 bg-white rounded-full shadow-md text-gray-700 font-medium text-sm hover:bg-blue-600 hover:text-white transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              {category}
            </button>
          ))}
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
          animation: scroll 20s linear infinite;
        }
        
        @media (min-width: 768px) {
          .animate-scroll {
            animation: scroll 25s linear infinite;
          }
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};


export default Scroller