import React from "react";
import { motion } from "framer-motion";
import {
  Upload,
  Sparkles,
  UserCheck,
  Rocket,
} from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: Upload,
      title: "Post Your Job",
      description:
        "Describe your role using simple language. No complicated forms or manual filtering required.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Sparkles,
      title: "AI Finds Best Matches",
      description:
        "Our AI recruitment engine scans over 500M+ profiles and ranks candidates based on experience, skills, availability, and hiring intent.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: UserCheck,
      title: "Review Top Talent",
      description:
        "Access AI-curated candidate shortlists with transparent match scores, verified details, and role-fit insights.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Rocket,
      title: "Start Hiring Faster",
      description:
        "Send personalized outreach messages, schedule interviews instantly, and move top candidates through your hiring pipeline efficiently.",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section className="relative py-12 lg:py-20 bg-white overflow-hidden">
      {/* Background Blur Effects */}
      <motion.div
        className="absolute top-0 left-0 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-40"
        animate={{
          x: [0, 20, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-40"
        animate={{
          x: [0, -20, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 uppercase tracking-tight">
            How It Works
          </h2>

          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            From job post to perfect hire in 4 simple steps
          </p>
        </motion.div>

        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
              }}
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 via-orange-500 to-green-500 origin-left rounded-full opacity-30"
            />
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.2,
                    duration: 0.6,
                  }}
                  className="relative"
                >
                  {/* Step Number */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.2 + 0.3,
                      type: "spring",
                      stiffness: 200,
                    }}
                    className="absolute -top-4 right-4 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center border-4 border-slate-50 z-20"
                  >
                    <span className="text-base font-bold text-slate-900">
                      {index + 1}
                    </span>
                  </motion.div>

                  {/* Card */}
                  <motion.div
                    whileHover={{
                      y: -10,
                    }}
                    className="group relative h-full p-6 rounded-3xl bg-white border border-[#F1F5F9] hover:border-blue-200 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
                  >
                    {/* Hover Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative">
                      {/* Icon */}
                      <motion.div
                        whileHover={{
                          rotate: 6,
                          scale: 1.08,
                        }}
                        className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${step.color} mb-5 shadow-lg`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>

                      {/* Title */}
                      <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 group-hover:text-[#1877F2] transition-colors">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-500 leading-relaxed text-[15px] md:text-base">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Mobile Connector */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-5">
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: index * 0.2 + 0.4,
                        }}
                        className="w-1 h-10 bg-gradient-to-b from-slate-200 to-transparent rounded-full"
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
