import React from 'react';

const Pricing = () => {
  return (
    <section className="relative py-20 px-6 overflow-hidden bg-[#F7F9FC] flex flex-col items-center justify-center text-center min-h-[500px]">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[#1877F2] rounded-full opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10 ">
        <h2 className="text-5xl md:text-6xl font-black text-[#042C53] mb-8 leading-tight">
          <span style={{
            background: 'linear-gradient(90deg, #042C53 0%, #06335E 7.14%, #083A69 14.29%, #0B4175 21.43%, #0E4881 28.57%, #12508D 35.71%, #155799 42.86%, #185FA5 50%, #155799 57.14%, #12508D 64.29%, #0E4881 71.43%, #0BBAEB 78.57%, #083A69 85.71%, #06335E 92.86%, #042C53 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>PREMIUM FEATURES</span> <br />
          <span className="bg-gradient-to-r from-[#042C53] to-[#042C53] bg-clip-text text-transparent">
            COMING SOON
          </span>
        </h2>
        
        <p className="text-[18px] md:text-[20px] text-gray-500 font-medium leading-relaxed max-w-3xl mx-auto mb-12">
          Advanced AI-powered tools designed to automate job applications, improve recruiter visibility, 
          enhance interview preparation, and maximize hiring success.
        </p>
        
        <div className="max-w-full mx-auto text-left  py-4">
          <h3 className="text-xl font-bold text-[#042C53] mb-6 flex items- gap-2">
            <div className="" />
            Upcoming Features:
          </h3>
          <ul className="space-y-4">
            {[
              "Smart Recruiter Messaging",
              "Personalized Career Roadmaps",
              "AI Interview Practice Sessions",
              "Salary Benchmarking Tools",
              "Premium Employer Visibility"
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-600 font-semibold text-[15px]">
                <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <div className="w-1.5 h-1.5 bg-[#185FA5] rounded-full" />
                </div>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
        
      {/* Decorative Orbs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#00D1FF] rounded-full blur-[120px] opacity-10" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#1877F2] rounded-full blur-[120px] opacity-10" />

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.5); }
        }
      `}</style>
    </section>
  );
};

export default Pricing;
