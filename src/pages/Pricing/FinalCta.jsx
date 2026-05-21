import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

export default function FinalCta() {
  const navigate = useNavigate();
  return (
    <section className=" px-6 relative overflow-hidden text-white" style={{ background: 'linear-gradient(135deg, #1B2B4D 0%, #1D3664 7.14%, #1E427C 14.29%, #1E4E95 21.43%, #1C5AAE 28.57%, #1866C9 35.71%, #1073E3 42.86%, #0080FF 50%, #1073E3 57.14%, #1866C9 64.29%, #1C5AAE 71.43%, #1E4E95 78.57%, #1E427C 85.71%, #1D3664 92.86%, #1B2B4D 100%)' }}>
      <div className="relative max-w-5xl mx-auto text-center py-16">
        <h2 className="text-4xl md:text-5xl font-black text-white leading-tight uppercase">
          START HIRING SMARTER <br /> WITH AI
        </h2>
        <h5 className="mt-8 text-lg font-black text-white/90">Reduce Your Time-to-Hire by 10X</h5>
        <p className="mt-4 text-lg text-white/80">
          Leverage AI-powered candidate matching, intelligent sourcing, recruitment automation, and verified talent discovery to close positions faster and hire with confidence.
        </p>

        <div className="mt-12 max-w-3xl mx-auto">
          <h4 className="text-xl font-bold text-white mb-8">Why Recruiters Choose GrabJobZ:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {[
              "Access 500M+ candidate profiles",
              "AI-powered concept-based search",
              "Faster shortlisting and outreach",
              "Better hiring ROI",
              "Lower sourcing costs",
              "Scalable recruitment workflows",
              "Enterprise-grade hiring automation"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-white/80 shadow-sm hover:shadow-md transition-all group">
                <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-[#1877F2] flex items-center justify-center shadow-lg shadow-blue-100 group-hover:scale-110 transition-transform">
                  <FiCheck className="text-white text-sm" />
                </div>
                <span className="text-[#0F3A6E] font-bold text-sm">{point}</span>
              </div>
            ))}
          </div>
        </div>

        <motion.button 
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 30px rgba(30, 107, 255, 0.4)",
          }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/contact")}
          className="mt-12 inline-flex items-center justify-center gap-3 rounded-full px-10 py-4 text-base font-bold text-white shadow-xl hover:shadow-2xl transition-all duration-300"
          style={{ background: 'linear-gradient(90deg, #1E6BFF 0%, #1B72FF 7.14%, #1879FF 14.29%, #147FFF 21.43%, #1186FF 28.57%, #0D8CFF 35.71%, #0993FF 42.86%, #0599FF 50%, #029FFF 57.14%, #00A5FF 64.29%, #00ABFF 71.43%, #00B1FF 78.57%, #00B6FF 85.71%, #00BCFF 92.86%, #00C2FF 100%)' }}
        >
          Get Started Free <FiArrowRight className="text-xl" />
        </motion.button>
      </div>
    </section>
  );
}
