import React from 'react';
import { motion } from "framer-motion";
import { Coins, Brain, Users, Briefcase } from "lucide-react";
import { FiCheck } from 'react-icons/fi';

export default function HiringStats() {
  const flow = [
    { icon: Coins, label: "Credits", color: "#1E6BFF" },
    { icon: Brain, label: "AI Engine", color: "#00C2FF" },
    { icon: Users, label: "Candidates", color: "#1E6BFF" },
    { icon: Briefcase, label: "Hires", color: "#00C2FF" },
  ];

  return (
    <section className="py-16 px-6 bg-[#F7F9FC] overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <div className="relative z-10 text-center max-w-full mx-auto">
          <h2 className="text-4xl md:text-4xl font-black font-semibold text-[#042C53] uppercase leading-tight">EVERY CREDIT = FASTER HIRING</h2>
          <h5 className="mt-2 text-lg font-semibold text-[#042C53]">Turn AI Credits into Successful Placements</h5>
          <p className="mt-4 text-gray-500 text-base md:text-lg max-w-3xl mx-auto">
            GrabJobZ AI Credits power every stage of the hiring process — from intelligent candidate sourcing and profile unlocking to outreach automation and faster placements.
          </p>

          {/* Benefits Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left max-w-5xl mx-auto mb-20">
            <div className="sm:col-span-2 lg:col-span-3 text-center mb-4">
              <span className="text-[#1877F2] font-medium text-xl ">AI Credits Help You</span>
            </div>
            {[
              "Discover qualified candidates instantly",
              "Unlock verified contact details",
              "Build hiring pipelines faster",
              "Reduce recruitment costs",
              "Automate sourcing workflows",
              "Improve recruiter productivity",
              "Accelerate hiring decisions"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/60 backdrop-blur-sm px-5 py-3 rounded-3xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all hover:bg-white hover:shadow-[0_20px_50px_rgba(24,119,242,0.1)] group cursor-default">
                <div className="flex-shrink-0 w-8 h-8 rounded-2xl bg-blue-50 flex items-center justify-center group-hover:bg-[#1877F2] transition-all duration-300">
                  <FiCheck className="text-[#1877F2] group-hover:text-white text-sm" />
                </div>
                <span className="text-[#042C53] font-semibold text-sm tracking-tight">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hiring Flow Visualization (Added Animation Section) */}
        <div className="relative flex flex-col lg:flex-row items-center justify-center gap-4 px-4">
          {flow.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === flow.length - 1;

            return (
              <div key={index} className="flex flex-col lg:flex-row items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="relative"
                >
                  {/* Glow ring */}
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.5,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 rounded-3xl blur-xl"
                    style={{ backgroundColor: step.color }}
                  />

                  {/* Card */}
                  <div className="relative bg-white/80 backdrop-blur-xl border border-[#00C2FF]/20 rounded-3xl p-8 shadow-xl w-48 h-48 flex flex-col items-center justify-center">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                      style={{
                        background: `linear-gradient(135deg, ${step.color}15, ${step.color}05)`,
                      }}
                    >
                      <Icon
                        className="w-8 h-8"
                        style={{ color: step.color }}
                      />
                    </div>

                    <div className="text-lg text-[#071C3F] text-center font-semibold">
                      {step.label}
                    </div>
                  </div>
                </motion.div>

                {/* Connecting line with animated gradient (Desktop) */}
                {!isLast && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.2 + 0.3,
                      duration: 0.6,
                    }}
                    className="hidden lg:block relative w-16 h-1 mx-4 origin-left"
                  >
                    <motion.div
                      animate={{
                        backgroundPosition: [
                          "0% 50%",
                          "100% 50%",
                          "0% 50%",
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${flow[index].color}, ${flow[index + 1].color})`,
                        backgroundSize: "200% 100%",
                      }}
                    />

                    {/* Animated dot */}
                    <motion.div
                      animate={{
                        x: [0, 50, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.5,
                        ease: "easeInOut",
                      }}
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-lg"
                    />
                  </motion.div>
                )}

                {/* Connecting line with animated gradient (Mobile) */}
                {!isLast && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.2 + 0.3,
                      duration: 0.6,
                    }}
                    className="block lg:hidden relative w-1 h-16 my-4 origin-top"
                  >
                    <motion.div
                      animate={{
                        backgroundPosition: [
                          "50% 0%",
                          "50% 100%",
                          "50% 0%",
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `linear-gradient(180deg, ${flow[index].color}, ${flow[index + 1].color})`,
                        backgroundSize: "100% 200%",
                      }}
                    />

                    {/* Animated dot */}
                    <motion.div
                      animate={{
                        y: [0, 50, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.5,
                        ease: "easeInOut",
                      }}
                      className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white shadow-lg"
                    />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
