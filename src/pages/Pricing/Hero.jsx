import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Target, Zap } from "lucide-react";
import { FiCheck } from "react-icons/fi";

export default function Hero() {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-[75vh]  flex items-center justify-center overflow-hidden bg-[#F7F9FC]">
      {/* Radial blue glow */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#1E6BFF] to-[#00C2FF] rounded-full blur-[120px]" />
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `
            linear-gradient(#0A2A66 1px, transparent 1px),
            linear-gradient(90deg, #0A2A66 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating UI Elements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="absolute top-[10%] md:top-[16%] left-[3%] md:left-[8%] scale-[0.8] md:scale-100"
      >
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="bg-white/60 backdrop-blur-md border border-[#00C2FF]/30 rounded-2xl px-6 py-3 shadow-lg"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#1E6BFF]" />
            <span className="text-sm text-[#0B1F3A]">
              AI-Powered
            </span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="absolute top-[10%] md:top-[25%] right-[1%] md:right-[5%] scale-[0.8] md:scale-100"
      >
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="bg-white/60 backdrop-blur-md border border-[#00C2FF]/30 rounded-2xl px-6 py-3 shadow-lg"
        >
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-[#1E6BFF]" />
            <span className="text-sm text-[#0B1F3A]">
              500M+ Profiles
            </span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="absolute bottom-[4%] md:bottom-[26%] left-[10%] md:left-[19%] scale-[0.8] md:scale-100"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="bg-white/60 backdrop-blur-md border border-[#00C2FF]/30 rounded-2xl px-6 py-3 shadow-lg"
        >
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#1E6BFF]" />
            <span className="text-sm text-[#0B1F3A]">
              60s Results
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-44">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl lg:text-5xl font-semibold tracking-tight text-[#071C3F] mb-6 leading-tight uppercase pt-8"
        >
          Simple, Transparent Pricing
          <br />
          <span className="text-4xl md:text-6xl lg:text-4xl font-semibold tracking-tight text-[#071C3F] mb-6 leading-tight">for Smarter AI-Powered Hiring</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-lg md:text-xl text-[#6B7C93] mb-8 max-w-2xl mx-auto leading-relaxed font-medium"
        >

        </motion.p>

        {/* Benefits List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-3xl mx-auto space-y-4 mb-12"
        >
          <div className="flex items-start gap-4 justify-center">
            <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-[#1877F2]/10 flex items-center justify-center">
              <FiCheck className="text-[#1877F2] text-xs" />
            </div>
            <p className="text-gray-500 font-medium leading-relaxed text-left max-w-xl">
              Choose the perfect recruitment plan for your hiring team and start sourcing, matching, and hiring top talent faster with GrabJobZ’s AI-powered recruitment platform.
            </p>
          </div>
          <div className="flex items-start gap-4 justify-center">
            <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-[#1877F2]/10 flex items-center justify-center">
              <FiCheck className="text-[#1877F2] text-xs" />
            </div>
            <p className="text-gray-500 font-medium leading-relaxed text-left max-w-xl mb-6">
              Flexible pricing designed for startups, staffing agencies, enterprises, and modern recruitment teams with transparent costs, scalable AI credits, and no hidden fees.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 30px rgba(30, 107, 255, 0.4)",
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/contact")}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-[#1E6BFF] to-[#00C2FF] text-white text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            start free trail
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/contact")}
            className="px-8 py-3 rounded-full bg-white/80 backdrop-blur-sm text-[#071C3F] text-lg font-bold border border-[#1E6BFF]/20 hover:border-[#1E6BFF]/40 transition-all duration-300"
          >
            Talk to sales
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
