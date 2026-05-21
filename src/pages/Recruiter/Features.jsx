import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  BarChart3,
  Shield,
  Zap,
  Globe,
  MessageSquare,
} from "lucide-react";

export default function Features() {
  const featureList = [
    {
      icon: Search,
      title: "Smart Candidate Search",
      description:
        "Find top talent instantly using natural language search or advanced Boolean search functionality.",
      gradient: "from-blue-500 to-cyan-500",
      glowColor: "rgba(59, 130, 246, 0.3)",
    },
    {
      icon: BarChart3,
      title: "Recruitment Analytics Dashboard",
      description:
        "Monitor hiring pipeline performance with clear, actionable, real-time recruiting insights.",
      gradient: "from-purple-500 to-pink-500",
      glowColor: "rgba(168, 85, 247, 0.3)",
    },
    {
      icon: Shield,
      title: "Verified Candidate Profiles",
      description:
        "Access trusted profiles with cross-verified experience, skills, and contact details.",
      gradient: "from-green-500 to-emerald-500",
      glowColor: "rgba(34, 197, 94, 0.3)",
    },
    {
      icon: Zap,
      title: "Instant Hiring Notifications",
      description:
        "Receive real-time alerts for new candidate matches, responses, and application activity.",
      gradient: "from-yellow-500 to-orange-500",
      glowColor: "rgba(234, 179, 8, 0.3)",
    },
    {
      icon: Globe,
      title: "Global Talent Reach",
      description:
        "Source candidates across 20+ countries and multiple industries effortlessly.",
      gradient: "from-indigo-500 to-blue-500",
      glowColor: "rgba(99, 102, 241, 0.3)",
    },
    {
      icon: MessageSquare,
      title: "AI Recruitment Assistant",
      description:
        "Ask hiring questions naturally and receive ranked candidate recommendations instantly.",
      gradient: "from-rose-500 to-pink-500",
      glowColor: "rgba(244, 63, 94, 0.3)",
    },
  ];

  return (
    <section className="relative py-12 lg:py-20 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      {/* Background Blur */}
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
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0b3b66] mb-4 tracking-tight uppercase">
            Powerful Recruitment Features
          </h2>

          <p className="text-lg md:text-xl text-gray-500 font-medium max-w-2xl mx-auto">
            Everything modern recruiters and staffing teams need — built into one intelligent hiring platform.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {featureList.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.5,
                }}
                whileHover={{
                  rotateY: 5,
                  rotateX: 5,
                  scale: 1.04,
                }}
                className="relative group perspective-[1000px] h-full"
              >
                {/* Card */}
                <div className="relative h-full p-6 rounded-[32px] bg-gradient-to-br from-white to-slate-50 border border-slate-100 overflow-hidden transition-all duration-500 group-hover:border-transparent shadow-sm group-hover:shadow-2xl">
                  {/* Glow Effect */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
                    style={{
                      background: `radial-gradient(circle at center, ${feature.glowColor}, transparent 70%)`,
                    }}
                  />

                  {/* Gradient Overlay */}
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${feature.gradient}`}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="relative mb-6">
                      {/* Icon Glow */}
                      <div
                        className={`absolute inset-0 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500 bg-gradient-to-br ${feature.gradient} rounded-2xl`}
                      />

                      {/* Icon Box */}
                      <motion.div
                        whileHover={{
                          rotate: 6,
                          scale: 1.08,
                        }}
                        className={`relative inline-flex p-3 rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg md:text-xl font-bold text-[#0b3b66] mb-3 group-hover:text-[#1877F2] transition-colors">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-500 leading-relaxed text-[15px] md:text-base font-medium">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
