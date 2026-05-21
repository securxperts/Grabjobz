import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const Optimization = () => {
  const [score, setScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setScore((prev) => {
          if (prev >= 92) {
            clearInterval(interval);
            return 92;
          }
          return prev + 2;
        });
      }, 30);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const features = [
    'AI keyword extraction from live job descriptions',
    'Real-time ATS score with instant optimization suggestions',
    'ATS-compatible formatting for all major recruitment platforms',
    'One-click resume customization for every job application',
    'Professional templates designed for recruiter readability',
    'Smart content suggestions based on your industry and role',
  ];

  const metrics = [
    { label: "Keywords Match", value: 95, delay: 0.2 },
    { label: "Format Score", value: 88, delay: 0.4 },
    { label: "Skills Alignment", value: 92, delay: 0.6 },
    { label: "Experience Match", value: 90, delay: 0.8 },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#042C53] via-[#185FA5] to-[#042C53] relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundImage:
            "linear-gradient(45deg, transparent 40%, white 50%, transparent 60%)",
          backgroundSize: "200% 200%",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl  font-black text-white mb-6 leading-tight uppercase">
              BUILD AN{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-white bg-clip-text text-transparent">
                ATS-OPTIMIZED
              </span>
              <br />
              RESUME
            </h2>

            <p className="text-xl text-white/90 leading-relaxed">
              Most resumes never reach recruiters because they fail ATS screening systems. GrabJobZ helps you build a professional ATS-friendly resume that improves ranking, visibility, and interview chances.
            </p>

            <div className="space-y-4 pt-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CheckCircle2 className="w-6 h-6 text-[#00D4FF]" />
                  <span className="text-white/90 text-lg">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl">
              {/* Score Ring */}
              <div className="flex items-center justify-center mb-8">
                <div className="relative">
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="12"
                      fill="none"
                    />

                    <motion.circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray="502.4"
                      initial={{ strokeDashoffset: 502.4 }}
                      animate={{
                        strokeDashoffset:
                          502.4 - (502.4 * 92) / 100,
                      }}
                      transition={{
                        duration: 2,
                        ease: "easeOut",
                        delay: 0.5,
                      }}
                    />

                    <defs>
                      <linearGradient
                        id="gradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#00D4FF" />
                        <stop offset="100%" stopColor="#ffffff" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-6xl font-bold text-white">
                      {score}
                    </span>

                    <span className="text-white/70 text-sm">
                      ATS Score
                    </span>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="space-y-4">
                {metrics.map((metric, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: metric.delay }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-white/90 font-medium text-sm">
                        {metric.label}
                      </span>

                      <span className="text-[#00D4FF] font-bold">
                        {metric.value}%
                      </span>
                    </div>

                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#00D4FF] to-white rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${metric.value}%` }}
                        viewport={{ once: true }}
                        transition={{
                          delay: metric.delay,
                          duration: 1,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Optimization;