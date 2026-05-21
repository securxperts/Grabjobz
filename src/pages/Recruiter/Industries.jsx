import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Briefcase,
  Heart,
  GraduationCap,
  Factory,
  ShoppingCart,
  Landmark,
  Cpu,
} from "lucide-react";

export default function Industries() {
  const industries = [
    {
      icon: Code,
      name: "Technology",
      count: "120M+",
      color: "#0D7CFF",
      bg: "rgba(13, 124, 255, 0.15)",
    },
    {
      icon: Briefcase,
      name: "Finance & Banking",
      count: "85M+",
      color: "#22C55E",
      bg: "rgba(34, 197, 94, 0.15)",
    },
    {
      icon: Heart,
      name: "Healthcare & Pharma",
      count: "95M+",
      color: "#EF4444",
      bg: "rgba(239, 68, 68, 0.15)",
    },
    {
      icon: GraduationCap,
      name: "Executive Leadership",
      count: "70M+",
      color: "#A855F7",
      bg: "rgba(168, 85, 247, 0.15)",
    },
    {
      icon: Factory,
      name: "Manufacturing",
      count: "65M+",
      color: "#F97316",
      bg: "rgba(249, 115, 22, 0.15)",
    },
    {
      icon: ShoppingCart,
      name: "Retail & E-commerce",
      count: "80M+",
      color: "#EC4899",
      bg: "rgba(236, 72, 153, 0.15)",
    },
    {
      icon: Landmark,
      name: "Government & Public Sector",
      count: "45M+",
      color: "#3B82F6",
      bg: "rgba(59, 130, 246, 0.15)",
    },
    {
      icon: Cpu,
      name: "AI & Machine Learning",
      count: "55M+",
      color: "#14B8A6",
      bg: "rgba(20, 184, 166, 0.15)",
    },
  ];

  const stats = [
    {
      label: "Profiles Indexed",
      value: "500M+",
    },
    {
      label: "Job Categories",
      value: "150+",
    },
    {
      label: "Countries Covered",
      value: "195",
    },
    {
      label: "Successful Placements",
      value: "2M+",
    },
  ];

  return (
    <section
      className="relative py-12 lg:py-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #1D3563 0%, #067BF4 50%, #1C335D 100%)",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%),
              linear-gradient(-45deg, rgba(255,255,255,0.1) 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, rgba(255,255,255,0.1) 75%),
              linear-gradient(-45deg, transparent 75%, rgba(255,255,255,0.1) 75%)
            `,
            backgroundSize: "40px 40px",
            backgroundPosition:
              "0 0, 0 20px, 20px -20px, -20px 0px",
          }}
        />
      </div>

      {/* Blur Effects */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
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
        className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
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

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
         

          {/* Title */}
          <h2 className="text-4xl md:text-4xl lg:text-5xl font-black text-white mb-4 uppercase tracking-tight">
            Talent Across Every Industry
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-medium">
            From technology professionals to executive leadership roles, GrabJobZ helps recruiters hire across every major industry and business sector.
          </p>
        </motion.div>

        {/* Industry Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.5,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="relative group cursor-pointer"
              >
                {/* Card */}
                <div
                  className="relative h-full p-5 rounded-[32px] backdrop-blur-xl border border-white/10 hover:border-white/30 transition-all duration-500 overflow-hidden bg-white/[0.05] hover:bg-white/[0.1] flex flex-col items-center"
                >
                  {/* Glow Effect */}
                  <div
                    className="absolute inset-0 rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                    style={{
                      background: `radial-gradient(circle at center, ${industry.color}33, transparent 70%)`,
                    }}
                  />

                  {/* Content */}
                  <div className="relative z-10 text-center">
                    {/* Icon */}
                    <div className="mb-4 flex justify-center">
                      <motion.div
                        whileHover={{
                          scale: 1.15,
                          rotate: 5,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                        }}
                        className="inline-flex p-3 rounded-2xl shadow-lg bg-white"
                      >
                        <Icon
                          className="w-7 h-7"
                          style={{
                            color: industry.color,
                          }}
                        />
                      </motion.div>
                    </div>

                    {/* Name */}
                    <h3 className="text-[17px] md:text-lg font-bold text-white mb-2 leading-tight">
                      {industry.name}
                    </h3>

                    {/* Count */}
                    <div className="text-[14px] font-bold text-white/40  tracking-wider">
                      {industry.count} professionals
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16"
        >
          <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-10 uppercase tracking-tight">Platform Scale & Reach</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.5 + index * 0.1,
                }}
                whileHover={{
                  y: -5,
                }}
                className="text-center p-6 md:p-8 rounded-[24px] bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-3xl md:text-4xl font-black text-white mb-2">
                  {stat.value}
                </div>

                <div className="text-[10px] md:text-[12px] font-bold text-white/40 uppercase tracking-widest">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
