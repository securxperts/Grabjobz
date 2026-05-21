import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Compass, AlertCircle } from 'lucide-react';

export default function NotFound() {
  useEffect(() => {
    document.title = "404 - Page Not Found | GrabJobZ";
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F6F8FC] via-white to-[#F6F8FC] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Dynamic Glowing Background Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #31D6FF 0%, transparent 70%)',
          }}
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #0D47FF 0%, transparent 70%)',
          }}
          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0],
            scale: [1.15, 1, 1.15],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 max-w-xl w-full text-center">
        {/* Dynamic Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="p-8 md:p-12 rounded-[32px] bg-white/60 backdrop-blur-2xl border border-white/80 shadow-[0_20px_50px_rgba(13,71,255,0.08)] flex flex-col items-center"
        >
          {/* Glowing Animated Icon Holder */}
          <motion.div
            className="relative w-28 h-28 mb-8 flex items-center justify-center"
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Radar scanner glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full bg-[#0D47FF]/10 border border-[#0D47FF]/20"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.6, 0.1, 0.6],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0D47FF] to-[#31D6FF] flex items-center justify-center shadow-lg shadow-[#0D47FF]/20 relative z-10">
              <Compass className="w-10 h-10 text-white animate-[spin_10s_linear_infinite]" />
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-amber-500 border-2 border-white flex items-center justify-center shadow-md z-20"
            >
              <AlertCircle className="w-4 h-4 text-white" />
            </motion.div>
          </motion.div>

          {/* Large Error Text */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-8xl font-black bg-gradient-to-r from-[#0D47FF] via-[#1E90FF] to-[#31D6FF] bg-clip-text text-transparent leading-none tracking-tight font-inter select-none"
          >
            404
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl md:text-3xl font-extrabold text-[#021B5B] mt-4 mb-3 uppercase tracking-wide font-inter"
          >
            Page Not Found
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-[#021B5B]/70 text-base md:text-lg mb-8 max-w-md mx-auto leading-relaxed font-inter"
          >
            The field or page you searched for isn't configured in this project. Let's get you back on track!
          </motion.p>

          {/* Action Buttons Grid */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 w-full justify-center"
          >
            {/* Primary back to Home button */}
            <Link
              to="/"
              className="flex items-center justify-center gap-2.5 px-6 py-3 bg-gradient-to-r from-[#0D47FF] to-[#1E90FF] hover:from-[#1E90FF] hover:to-[#0D47FF] text-white rounded-2xl font-semibold shadow-xl shadow-[#0D47FF]/20 hover:shadow-2xl hover:shadow-[#0D47FF]/40 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 group font-inter text-base"
            >
              <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Back to Home
            </Link>

            {/* Secondary go back button */}
            <button
              onClick={() => window.history.back()}
              className="flex items-center justify-center gap-2.5 px-6 py-3 bg-white/80 hover:bg-white text-[#0D47FF] border border-[#0D47FF]/25 hover:border-[#0D47FF]/50 rounded-2xl font-semibold backdrop-blur-xl transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 group font-inter text-base"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              Go Back
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
