import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { Sparkles } from "lucide-react";

export default function Pricing() {
  const navigate = useNavigate();
  const plans = [
    {
      name: "Starter",
      price: "269",
      creditPrice: "$0.0269/credit",
      description: "Best for: Startups & small hiring teams",
      features: [
        "10,000 AI Credits",
        "Access to 500M+ global candidate profiles",
        "AI-powered concept-based search",
        "Find candidates in under 60 seconds",
        "Contact unlocks (Email & Phone)",
        "Excel export support",
        "1 Year credit validity",
        "Email support",
      ],
      highlighted: false,
    },
    {
      name: "Professional",
      price: "3,639",
      creditPrice: "$0.0182/credit",
      description: "Best for: Recruitment agencies & high-volume teams",
      features: [
        "200,000 AI Credits",
        "Everything in Growth Plan",
        "High-volume sourcing at scale",
        "Multi-role & multi-client support",
        "Faster hiring cycle",
        "Lower sourcing cost per hire",
        "Team collaboration & shared usage",
        "Dedicated account assistance",
      ],
      highlighted: false,
    },
    {
      name: "Growth",
      price: "1049",
      creditPrice: "$0.0210/credit",
      description: "Best for: Growing companies & consistent hiring",
      features: [
        "Growing companies & consistent hiring",
        "Everything in Starter Plan",
        "Lower cost per credit for better ROI",
        "Bulk candidate sourcing for multiple roles",
        "Faster shortlisting & pipeline building",
        "Smart sourcing for niche roles",
        "Priority email support",
        "1 Year credit validity",
      ],
      highlighted: true,
      badge: "Most Popular",
    },
    {
      name: "Enterprise",
      price: "7849",
      creditPrice: "$0.0157/credit",
      description: "Best for: Enterprises & large-scale operations",
      features: [
        "500,000 AI Credits",
        "Everything in Professional Plan",
        "Lowest cost per credit (max savings)",
        "Dedicated account manager",
        "API / ATS integration support",
        "Multi-user access & role controls",
        "SLA-based priority support",
        "White-label solutions available",
      ],
      highlighted: false,
    },
  ];

  return (
    <section className="relative py-12 lg:py-16 bg-gradient-to-b from-white to-slate-50 overflow-hidden">
      {/* Background Blur Effects */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"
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
        className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-40"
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
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F172B] mb-4 uppercase tracking-tight">
            Simple, Transparent Pricing
          </h2>

          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-medium">
            Flexible pricing for every hiring team. No hidden fees. Cancel anytime.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-6 mb-12 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
              }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className={`relative rounded-[32px] border-2 p-8 transition-all duration-500 flex flex-col ${
                plan.highlighted
                  ? "bg-gradient-to-br from-[#1877F2] to-[#00a8ff] border-transparent text-white shadow-2xl shadow-blue-500/30 lg:scale-105 z-10"
                  : "bg-white border-slate-100 hover:border-blue-200 shadow-sm hover:shadow-2xl"
              }`}
            >
              {/* Popular Badge */}
              {plan.badge && (
                <div className="absolute top-[-18px] right-[-10px] z-20" style={{ 
                    width: '135.68px',
                    height: '32.02px',
                    transform: 'rotate(-12deg)',
                  }}>
                  <div className="text-white text-xs font-semibold rounded-full w-full h-full flex items-center justify-center" style={{ 
                    background: 'linear-gradient(90deg, #FDC700 0%, #FF6900 100%)',
                    boxShadow: '0px 5.56px 8.34px -5.56px #0000001A, 0px 13.89px 20.84px -4.17px #0000001A',
                    borderRadius: '23310018px'
                  }}>
                    <Sparkles className="w-3.5 h-3.5 mr-1" /> {plan.badge}
                  </div>
                </div>
              )}

              {/* Hover Glow */}
              {!plan.highlighted && (
                <div className="absolute inset-0 rounded-[32px] opacity-0 hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-100/30 to-cyan-100/20" />
              )}

              {/* Card Content */}
              <div className="relative z-10 flex flex-col h-full">
                {/* Plan Name */}
                <h3
                  className={`text-2xl font-semibold mb-2 uppercase ${
                    plan.highlighted
                      ? "text-white"
                      : "text-slate-900"
                  }`}
                >
                  {plan.name}
                </h3>

                {/* Description */}
                <p
                  className={`text-sm font-medium mb-6 ${
                    plan.highlighted
                      ? "text-blue-50"
                      : "text-slate-500"
                  }`}
                >
                  {plan.description}
                </p>

                {/* Pricing */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`text-4xl md:text-5xl font-black font-semibold tracking-tighter ${
                        plan.highlighted
                          ? "text-white"
                          : "text-slate-900"
                      }`}
                    >
                      ${plan.price}
                    </span>
                  </div>
                  <div
                    className={`text-xs font-semibold mt-2 uppercase tracking-wider ${
                      plan.highlighted
                        ? "text-blue-100"
                        : "text-blue-600"
                    }`}
                  >
                    {plan.creditPrice}
                  </div>
                </div>

                {/* Button */}
                <motion.button
                  whileHover={{
                    scale: 1.04,
                  }}
                  whileTap={{
                    scale: 0.96,
                  }}
                  onClick={() => navigate("/contact")}
                  className={`w-full py-4 rounded-2xl font-medium text-md mb-8 transition-all duration-300  tracking-widest shadow-md ${
                    plan.highlighted
                      ? "bg-white text-[#1877F2] hover:bg-blue-50"
                      : "bg-[#0F172B] text-white hover:bg-[#0F172B]"
                  }`}
                >
                  Get Started
                </motion.button>

                {/* Features */}
                <ul className="space-y-4 flex-1">
                  {plan.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.1 + i * 0.05,
                      }}
                      className="flex items-start gap-3"
                    >
                      <FiCheck
                        className={`shrink-0 w-5 h-5 mt-0.5 ${
                          plan.highlighted ? "text-white" : "text-green-500"
                        }`}
                      />

                      <span
                        className={`text-[15px] font-medium leading-relaxed ${
                          plan.highlighted ? "text-white/90" : "text-gray-600"
                        }`}
                      >
                        {feature}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            onClick={() => navigate("/contact")}
            className="px-4 py-3 rounded-xl border-2 border-slate-200 text-[#314158] font-semibold  text-md  hover:border-blue-300 hover:text-[#1877F2] hover:shadow-lg transition-all duration-300"
          >
            Contact Sales
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
