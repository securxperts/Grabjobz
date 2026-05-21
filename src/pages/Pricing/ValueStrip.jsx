import React from "react";
import { motion } from "framer-motion";
import { Zap, Clock, Users, TrendingUp } from "lucide-react";

const metrics = [
  {
    icon: Zap,
    label: "10x Faster",
    sublabel: "Hiring Speed",
    color: "#1E6BFF",
  },
  {
    icon: Clock,
    label: "60s",
    sublabel: "Search Time",
    color: "#00C2FF",
  },
  {
    icon: Users,
    label: "500M+",
    sublabel: "Profiles",
    color: "#1E6BFF",
  },
  {
    icon: TrendingUp,
    label: "Better ROI",
    sublabel: "Per Hire",
    color: "#00C2FF",
  },
];

export default function ValueStrip() {
  return (
    <section className="relative py-16 bg-gradient-to-br from-[#071C3F] to-[#0A2A66] overflow-hidden">
      {/* Animated background glow */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#00C2FF] rounded-full blur-[150px]"
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div>
          <div className="flex flex-wrap items-center justify-around gap-12 lg:gap-24">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: (index % metrics.length) * 0.1,
                    duration: 0.6,
                  }}
                  className="flex flex-col items-center min-w-[200px]"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative mb-4"
                  >
                    {/* Glow effect */}
                    <div
                      className="absolute inset-0 rounded-full blur-xl opacity-50"
                      style={{
                        backgroundColor: metric.color,
                      }}
                    />

                    <div className="relative w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-[#00C2FF]/30">
                      <Icon className="w-8 h-8 text-[#00C2FF]" />
                    </div>
                  </motion.div>

                  <div className="text-center">
                    <div className="text-4xl font-medium text-white mb-1">
                      {metric.label}
                    </div>

                    <div className="text-sm text-[#00C2FF]/80">
                      {metric.sublabel}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
