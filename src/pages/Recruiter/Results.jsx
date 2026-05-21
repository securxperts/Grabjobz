import React, { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { CheckCircle2 } from "lucide-react";

/* Counter Component */
function Counter({ from, to, duration = 2 }) {
  const count = useMotionValue(from);

  const rounded = useTransform(count, (latest) =>
    Math.round(latest)
  );

  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
  });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, {
        duration,
        ease: "easeOut",
      });

      return () => controls.stop();
    }
  }, [isInView, count, to, duration]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export default function Results() {
  const metrics = [
    {
      label: "Match Accuracy",
      value: 85,
      suffix: "%",
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Placement Success",
      value: 80,
      suffix: "%",
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Cost Reduction",
      value: 62,
      suffix: "%",
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "Hiring Speed",
      value: 10,
      suffix: "x",
      color: "from-orange-500 to-red-500",
    },
  ];

  const benefits = [
    "Reduce time-to-hire by up to 70%",
    "Lower sourcing and recruitment costs significantly",
    "Improve candidate quality and interview conversion rates",
    "Increase recruiter productivity without expanding teams",
    "Fill critical positions before competitors do",
  ];

  return (
    <section className="relative py-12 lg:py-32 bg-gradient-to-br from-[#0f62a8] via-[#087af2] to-[#042C53] text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Floating Blur */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"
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
        className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"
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
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
           

            {/* Heading */}
            <h2 className="text-4xl font-black mb-6 leading-tight uppercase">
              Transform Your Hiring ROI
            </h2>

            {/* Description */}
            <p className="text-lg md:text-xl text-blue-50 mb-10 leading-relaxed max-w-xl">
              Recruiters using GrabJobZ consistently achieve faster hiring cycles, better-quality candidates, and lower recruitment costs.
            </p>

            {/* Benefits */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.5,
                  }}
                  className="flex items-center gap-3"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.1 + 0.2,
                      type: "spring",
                      stiffness: 200,
                    }}
                  >
                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                  </motion.div>

                  <span className="text-base md:text-lg text-blue-50/90 font-medium">
                    {benefit}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  type: "spring",
                }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                }}
                className="relative p-8 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 transition-all duration-300 shadow-2xl"
              >
                {/* Glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-white/0 opacity-0 hover:opacity-100 transition-opacity duration-500" />

                {/* Progress Circle */}
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <svg
                    className="w-full h-full transform -rotate-90"
                    viewBox="0 0 140 140"
                  >
                    {/* Background Circle */}
                    <circle
                      cx="70"
                      cy="70"
                      r="56"
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="8"
                    />

                    {/* Animated Progress */}
                    <motion.circle
                      cx="70"
                      cy="70"
                      r="56"
                      fill="none"
                      strokeWidth="8"
                      strokeLinecap="round"
                      stroke="white"
                      initial={{ pathLength: 0 }}
                      whileInView={{
                        pathLength: metric.value / 100,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 2,
                        ease: "easeOut",
                      }}
                    />
                  </svg>

                  {/* Counter */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-black">
                        <Counter
                          from={0}
                          to={metric.value}
                        />
                        {metric.suffix}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Label */}
                <div className="text-center">
                <div className="text-sm md:text-base text-[#CAD5E2] font-medium tracking-wider">
                    {metric.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
