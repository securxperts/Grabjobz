import React from 'react';
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  FileText,
  Zap,
  ShieldCheck,
  Building2,
  TrendingUp,
} from "lucide-react";

const benefits = [
  {
    icon: Search,
    title: "AI-Powered Recruiter Discovery",
    description: "Connect with 800+ verified recruiters actively hiring candidates across India, Gulf countries, and remote roles.",
    position: "lg:top-[10%] lg:left-[5%]",
    delay: 0.2,
  },
  {
    icon: FileText,
    title: "ATS Resume Builder",
    description: "Create AI-optimized resumes designed to pass ATS screening systems and improve recruiter visibility instantly.",
    position: "lg:top-[5%] lg:right-[10%]",
    delay: 0.3,
  },
  {
    icon: Zap,
    title: "3X Faster Hiring Process",
    description: "Receive highly relevant job recommendations based on your skills, experience, and career goals",
    position: "lg:top-[40%] lg:left-[15%]",
    delay: 0.4,
  },
  {
    icon: ShieldCheck,
    title: "100% Verified Job Listings",
    description: "Apply only to genuine opportunities from trusted employers with zero fake jobs or inactive listings.",
    position: "lg:top-[35%] lg:right-[5%]",
    delay: 0.5,
  },
  {
    icon: Building2,
    title: "Multi-Industry Opportunities",
    description: "Explore openings across IT, finance, healthcare, engineering, marketing, creative, and international Gulf jobs",
    position: "lg:top-[70%] lg:left-[8%]",
    delay: 0.6,
  },
  {
    icon: TrendingUp,
    title: "Career Analytics Dashboard",
    description: "Track profile performance, resume score, recruiter engagement, and application success from one smart dashboard.",
    position: "lg:top-[68%] lg:right-[15%]",
    delay: 0.7,
  },
];

const WhyChoose = () => {
  const navigate = useNavigate();
  return (
    <section className="pt-16 pb-16 lg:pt-16 lg:pb-16 px-6 relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/candidate/features.png.png')" }}
      />



      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16 lg:mb-24"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-block mb-8"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.6 }}
          >
            <div className="relative">
              <div className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-2xl border-2 border-white/20">
                <span className="text-white font-black text-xl tracking-wider">
                  FEATURES
                </span>
              </div>

              <motion.div
                className="absolute -top-3 -right-3 w-6 h-6 bg-white rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [1, 0.5, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>

          <motion.h2
            className="text-7xl lg:text-8xl font-black text-white mb-8 leading-tight"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Why Choose
            <br />
            <span className="relative inline-block mt-4">
              <span className="text-white">GrabJobz</span>
              <motion.div
                className="absolute -bottom-4 left-0 right-0 h-3 bg-white rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
              <motion.div
                className="absolute -top-8 -right-8 text-6xl"
                animate={{ rotate: [0, 20, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ⚡
              </motion.div>
            </span>
          </motion.h2>

          <motion.p
            className="text-2xl text-white/90 font-bold max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Everything you need to <span className="text-white underline decoration-4 decoration-white/50">accelerate your career growth</span> from AI-powered resume optimization to verified recruiter connections and smarter job discovery tools.
          </motion.p>
        </motion.div>

        {/* Benefits Cards */}
        <div className="relative lg:min-h-[900px] max-w-6xl mx-auto flex flex-col lg:block gap-8 lg:gap-0 mt-16 lg:mt-0">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                className={`relative lg:absolute ${benefit.position} w-full lg:w-80`}
                initial={{
                  opacity: 0,
                  scale: 0,
                  rotate: isEven ? -180 : 180,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-100px",
                }}
                transition={{
                  delay: benefit.delay,
                  duration: 0.8,
                  type: "spring",
                  bounce: 0.5,
                }}
                whileHover={{
                  scale: 1.15,
                  rotate: isEven ? 5 : -5,
                  zIndex: 50,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="group cursor-pointer">
                  {/* Glow */}
                  <motion.div
                    className="absolute inset-0 bg-white rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.2 }}
                  />

                  {/* Card */}
                  <div className="relative bg-white rounded-3xl p-8 shadow-2xl border-4 border-white/20 overflow-hidden min-h-[300px] flex flex-col">
                    {/* Corner Gradient */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#185FA5] to-transparent opacity-10 rounded-bl-full" />

                    {/* Icon */}
                    <motion.div
                      className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#185FA5] to-[#042C53] flex items-center justify-center mb-6 shadow-xl relative"
                      whileHover={{
                        rotate: 0,
                        scale: 1.2,
                      }}
                      transition={{ duration: 0.6 }}>
                      <Icon className="w-10 h-10 text-white" />
                      {/* Pulse Ring */}
                      <motion.div
                        className="absolute inset-0 rounded-2xl border-4 border-[#185FA5]"
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.8, 0, 0.8],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>
                    {/* Content */}
                    <h3 className="text-[22px] font-black text-[#042C53] mb-4 group-hover:text-[#185FA5] transition-colors leading-tight">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 text-sm font-semibold leading-relaxed">
                      {benefit.description}
                    </p>
                    {/* Bottom Line */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-[#185FA5] to-[#042C53]"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: benefit.delay + 0.3,
                        duration: 0.6,
                      }}
                    />

                    {/* Number */}
                    <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gradient-to-br from-[#185FA5] to-[#042C53] flex items-center justify-center">
                      <span className="text-white font-black text-lg">
                        {index + 1}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        {/* CTA */}
        <motion.div
          className="text-center mt-16 lg:mt-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}  >
          <motion.button
            whileHover={{
              scale: 1.1,
              boxShadow: "0 20px 60px rgba(255, 255, 255, 0.2)",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/Pricing")}
            className="px-10 py-5 bg-white text-[#185FA5] rounded-2xl font-black text-xl shadow-2xl border-4 border-white/30"
          >
            Explore All Features →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
export default WhyChoose;