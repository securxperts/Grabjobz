import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const Cta = () => {
  const navigate = useNavigate();

  return (
    <section 
      className="relative py-24 px-6 overflow-hidden flex flex-col items-center justify-center text-center"
      style={{ background: 'radial-gradient(56.64% 106.45% at 50% 50%, rgba(14, 180, 228, 0.267) 0%, rgba(255, 255, 255, 1) 70%)' }}
    >
      <div className="max-w-4xl mx-auto relative z-10 space-y-10">
        {/* Heading */}
        <h2 className="text-5xl md:text-6xl font-black text-[#042C53] leading-tight tracking-tight">
          Your Next Career Opportunity <br />
          <span style={{ 
            background: 'linear-gradient(90deg, #185FA5 0%, #1867AB 7.14%, #176FB2 14.29%, #1777B8 21.43%, #167FBE 28.57%, #1588C5 35.71%, #1490CB 42.86%, #1398D2 50%, #11A1D8 57.14%, #0FA9DF 64.29%, #0DB2E5 71.43%, #0BBAEB 78.57%, #07C3F2 85.71%, #04CBF8 92.86%, #00D4FF 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>Starts with GrabJobZ</span>
        </h2>

        {/* Subtext */}
        <p className="text-[17px] md:text-[19px] text-gray-500 font-medium leading-relaxed max-w-3xl mx-auto px-4">
          Use AI-powered career matching, ATS resume optimization, and verified recruiter access to land 
          better jobs faster across India, Gulf countries, and remote opportunities worldwide.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
          <button 
            style={{ background: 'linear-gradient(90deg, #185FA5 0%, #165B9F 7.14%, #155799 14.29%, #135493 21.43%, #12508D 28.57%, #104C87 35.71%, #0E4881 42.86%, #0D457B 50%, #0B4175 57.14%, #0A3D6F 64.29%, #083A69 71.43%, #073664 78.57%, #06335E 85.71%, #052F59 92.86%, #042C53 100%)' }}
            onClick={() => window.location.href = 'https://futurejobs.ai/waitlist'}
            className="group relative px-10 py-5 text-white text-[18px] font-semibold rounded-2xl flex items-center gap-3 shadow-[0_20px_40px_rgba(4,44,83,0.3)] hover:shadow-[0_25px_50px_rgba(4,44,83,0.4)] transition-all duration-300 hover:-translate-y-1"
          >
            Start Free
            <FiArrowRight className="text-xl group-hover:translate-x-1 transition-transform" />
          </button>

          <button 
            className="px-10 py-5 bg-white text-[#042C53] text-[18px] font-semibold rounded-2xl border-2 border-gray-100 hover:border-[#042C53] transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1"
            onClick={() => window.location.href = 'https://futurejobs.ai/waitlist'}>
            Explore Jobs
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-col md:flex-row flex-wrap lg:flex-nowrap items-start md:items-center justify-center gap-x-8 gap-y-4 pt-6 opacity-80 w-fit mx-auto md:w-auto">
          {[
            '10,000+ Open Job Roles',
            '5,000+ Active Hiring Companies',
            '98% Candidate Placement Success'
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-2 whitespace-nowrap">
              <div className="w-2 h-2 bg-[#00D1FF] rounded-full" />
              <span className="text-gray-500 font-bold text-md tracking-wide ">{stat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Blur Orbs */}
      <div className="absolute -top-48 -left-48 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[120px] -z-10" />
      <div className="absolute -bottom-48 -right-48 w-[500px] h-[500px] bg-cyan-100/30 rounded-full blur-[120px] -z-10" />
    </section>
  );
};

export default Cta;
