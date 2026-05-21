import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  TrendingUp,
  Users,
  MapPin,
  Briefcase,
  Star,
  PlayCircle
} from "lucide-react";

export default function Hero() {
  const navigate = useNavigate();
  const candidateData = [
    {
      name: "Sarah Johnson",
      role: "Senior React Developer",
      location: "San Francisco, CA",
      match: 96,
      experience: "8 years",
      initials: "S"
    },
    {
      name: "Michael Chen",
      role: "Senior React Developer",
      location: "New York, NY",
      match: 94,
      experience: "7 years",
      initials: "M"
    },
    {
      name: "Emily Rodriguez",
      role: "Senior React Developer",
      location: "Austin, TX",
      match: 92,
      experience: "6 years",
      initials: "E"
    },
  ];

  return (
    <section className="relative min-h-[850px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-white to-[#F5F5FF] pt-24 pb-20 lg:pb-16">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-[#1877F2]/10 rounded-full blur-3xl"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl"
          animate={{ y: [0, -40, 0], x: [0, -30, 0] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-blue-200/50 mb-8 mt-12 lg:mt-0"
          >
            <Sparkles className="w-4 h-4 text-[#1877F2]" />
            <span className="text-sm font-semibold text-slate-700">
              AI-Powered Recruitment Platform
            </span>
          </motion.div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-[1.1] text-slate-900">
            Hire{" "}
            <span className="bg-gradient-to-r from-[#1877F2] to-[#60A5FA] bg-clip-text text-transparent">
              Top Talent
            </span>
            <br />
            Faster with AI-Powered Recruitment
          </h1>

          {/* Description */}
          <p className="text-base md:text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
            GrabJobZ helps recruiters, hiring managers, and staffing agencies discover, engage, and hire pre-verified candidates faster using advanced AI-powered candidate matching and smart recruitment automation.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = 'https://futurejobs.ai/waitlist'}
              className="px-6 py-3 rounded-xl bg-[#1877F2] text-white font-semibold text-base shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/25 transition-all w-full sm:w-auto flex items-center justify-center"
            >
              Find Candidates Now
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                navigate("/");
                setTimeout(() => {
                  const el = document.getElementById("video-tour");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 500);
              }}
              className="px-6 py-3 rounded-xl bg-white border-2 border-[#0A0A0A]/70 text-[#0A0A0A]/80 font-semibold text-base hover:bg-blue-50 transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <PlayCircle className="w-5 h-5" />
              Watch How It Works
            </motion.button>
          </div>
        </motion.div>

        {/* Right Dashboard */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative z-10"
        >
          {/* Main Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative bg-white/80 backdrop-blur-xl rounded-[24px] shadow-2xl border border-white p-6 max-w-[420px] mx-auto"
            style={{ boxShadow: '0 30px 80px rgba(16,24,40,0.1)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">
                  Active Search
                </h3>
                <p className="text-xl font-black text-slate-900">
                  Senior React Developer
                </p>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-[10px] font-black border border-green-100">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                92% Match
              </div>
            </div>

            {/* Candidate List */}
            <div className="space-y-3 mb-6">
              {candidateData.map((candidate, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  whileHover={{ x: 4, backgroundColor: "rgba(255,255,255,1)" }}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-100 hover:border-[#1877F2]/30 hover:shadow-lg transition-all cursor-pointer group"
                >
                  {/* Avatar */}
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1877F2] to-[#1B2947] flex items-center justify-center text-white font-black text-lg shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    {candidate.initials}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h4 className="font-bold text-slate-900 text-[15px]">
                        {candidate.name}
                      </h4>
                      <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#22C55E] text-[10px] font-black">
                        <Star className="w-2.5 h-2.5 fill-current" />
                        {candidate.match}%
                      </div>
                    </div>

                    <div className="text-[12px] font-semibold text-slate-500 mb-1">
                      {candidate.role}
                    </div>

                    <div className="flex items-center gap-3 text-[10px] font-medium text-slate-400">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {candidate.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3" />
                        {candidate.experience}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 rounded-xl bg-[#0D7CFF1A] ">
                <div className="text-xl font-bold text-[#0D7CFF]">847</div>
                <div className="text-[9px] font-bold text-slate-400  tracking-wider">Matches</div>
              </div>

              <div className="text-center p-3 rounded-xl bg-[#1B29471A] ">
                <div className="text-xl font-bold text-[#1B2947]">96%</div>
                <div className="text-[9px] font-bold text-slate-400  tracking-wider">Accuracy</div>
              </div>

              <div className="text-center p-3 rounded-xl bg-[#F0FDF4]">
                <div className="text-xl font-bold text-[#00A63E]">45s</div>
                <div className="text-[9px] font-bold text-slate-400  tracking-wider">Avg Time</div>
              </div>
            </div>
          </motion.div>

          {/* Floating Badges */}
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-10 sm:-top-6 right-0 px-4 py-3 sm:px-6 sm:py-4 rounded-2xl bg-white shadow-2xl border border-slate-50 z-20"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <Users className="w-6 h-6 text-[#1877F2]" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Database</div>
                <div className="text-sm font-black text-slate-900">500M+ Profiles</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-10 sm:-bottom-6 left-0 sm:-left-8 px-4 py-3 sm:px-6 sm:py-4 rounded-2xl bg-white shadow-2xl border border-slate-50 z-20"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Success Rate</div>
                <div className="text-sm font-black text-slate-900">92% Match</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
