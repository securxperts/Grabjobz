import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Clock,
  Target,
  TrendingUp,
  Shield,
  Sparkles,
} from "lucide-react";

export default function WhyChooseUs() {
  const benefits = [
    {
      icon: Brain,
      title: "AI-Powered Candidate Matching",
      description:
        "Go beyond keyword search. GrabJobZ uses intelligent AI matching to identify candidates based on skills, experience, intent, industry relevance, and role compatibility.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Clock,
      title: "Hire Qualified Talent in Minutes",
      description:
        "Generate highly relevant candidate shortlists in under 60 seconds and eliminate hours of manual sourcing and screening.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Target,
      title: "85% Match Accuracy",
      description:
        "Our AI-driven recruitment engine delivers highly accurate candidate recommendations aligned with your exact hiring requirements",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: TrendingUp,
      title: "500M+ Verified Talent Profiles",
      description:
        "Access one of the world’s largest AI-indexed talent databases across IT, healthcare, finance, engineering, sales, and executive hiring.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Shield,
      title: "Verified Candidate Profiles",
      description:
        "Every profile includes validated skills, verified work history, and authenticated contact information for confident hiring decisions",
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      icon: Sparkles,
      title: "Smart Recruitment Analytics",
      description:
        "Track hiring performance, outreach response rates, sourcing efficiency, and talent availability with real-time recruitment insights.",
      gradient: "from-cyan-500 to-teal-500",
    },
  ];

  return (
    <section
      className="relative py-12 lg:py-16 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)' }}
    >
      {/* Background Blur Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-10 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F172B] mb-4 uppercase">
            Why Choose GrabJobZ?
          </h2>

          <p className="text-lg md:text-xl text-[#45556C] max-w-2xl mx-auto">
            The smarter, faster, and more efficient way to source, evaluate, and hire top-performing talent globally.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -10,
                }}
                className="relative group"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-500/10 to-purple-500/10 blur-2xl" />

                {/* Card */}
                <div className="relative h-full p-6 rounded-3xl bg-white/80 backdrop-blur-xl border border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-2xl transition-all duration-500">
                  {/* Icon */}
                  <motion.div
                    whileHover={{
                      rotate: 6,
                      scale: 1.08,
                    }}
                    className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${benefit.gradient} mb-5 shadow-lg`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-[18px] font-bold text-[#0F172B] mb-3 group-hover:text-[#1877F2] transition-colors">
                    {benefit.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#45556C] leading-relaxed text-[15px] md:text-[16px]">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
