import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { plans, features as featureCategories } from "./PricingData";

export default function PricingPlans() {
  const navigate = useNavigate();
  return (
    <section className="relative py-12 bg-[#F7F9FC] overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-semibold tracking-tight text-[#071C3F] mb-4 leading-wide">
            CHOOSE YOUR PLAN
          </h1>
          <h3 className="text-2xl font-semibold tracking-tight text-[#1E293B] mb-4 uppercase">
            Transparent Pricing with No Hidden Costs
          </h3>

          <p className="text-md text-[#64748B] font-medium">
            Every plan includes access to GrabJobZ’s AI recruitment engine, global talent database, smart sourcing tools, and candidate matching technology.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => {
            const Icon = plan.icon;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.5,
                }}
                whileHover={{
                  y: -10,
                }}
                className="relative"
              >
                <div
                  className={`relative h-full rounded-3xl p-7 flex flex-col transition-all duration-300 ${plan.popular
                      ? "bg-white border-[3px] border-[#3B82F6] shadow-xl"
                      : plan.dark
                        ? "text-white shadow-lg"
                        : "bg-white border-[2px] border-[#E2E8F0] shadow-sm"
                    }`}
                  style={plan.dark ? { backgroundColor: '#2D3F5F', borderColor: '#2D3F5F', borderStyle: 'solid', borderWidth: '3px' } : {}}
                >
                  {/* Badge */}
                  {plan.popular && (
                    <div 
                      className="absolute -top-4 left-1/2 -translate-x-1/2 text-white px-2.5 py-2 rounded-full text-xs font-semibold shadow-md z-10 uppercase tracking-wide"
                      style={{ background: 'linear-gradient(90deg, #3B82F6 0%, #3980F5 8.33%, #377DF4 16.67%, #357AF3 25%, #3378F2 33.33%, #3175F2 41.67%, #2F73F1 50%, #2E70F0 58.33%, #2C6EEF 66.67%, #2A6BEE 75%, #2868ED 83.33%, #2766EC 91.67%, #2563EB 100%)' }}
                    >
                      ⭐ Most Popular
                    </div>
                  )}

                  {/* Icon */}
                  <div className="mb-6">
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${plan.dark
                          ? "bg-[#3B82F6]/20"
                          : "bg-[#3B82F6]/10"
                        }`}
                    >
                      <Icon className="w-7 h-7 text-[#3B82F6]" />
                    </div>
                  </div>

                  {/* Name */}
                  <h3
                    className={`text-xl font-semibold mb-2 uppercase tracking-tight ${plan.dark ? "text-white" : "text-[#1E293B]"
                      }`}
                  >
                    {plan.name}
                  </h3>

                  {/* Description */}
                  <p
                    className={`text-sm mb-6 leading-relaxed font-normal ${plan.dark ? "text-[#D1D5DC]" : "text-[#64748B]"
                      }`}
                  >
                    {plan.desc}
                  </p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-end gap-1 mb-2">
                      <span
                        className={`text-5xl font-semibold tracking-tighter ${plan.dark ? "text-white" : "text-[#1E293B]"
                          }`}
                      >
                        ${plan.price}
                      </span>
                    </div>

                    <p
                      className={`text-sm font-medium ${plan.dark ? "text-cyan-400" : "text-[#3B82F6]"
                        }`}
                    >
                      {plan.prices}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${plan.dark ? 'text-cyan-400' : 'text-[#3B82F6]'}`} />

                        <span
                          className={`text-sm leading-relaxed font-medium ${plan.dark
                              ? "text-white/90"
                              : "text-[#475569]"
                            }`}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Button */}
                  <div className="mt-auto">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate("/contact")}
                      className={`w-full py-4 rounded-xl text-base font-medium transition-all ${plan.popular
                          ? "text-white shadow-lg hover:shadow-xl"
                          : plan.dark
                            ? "text-[#1E293B] shadow-sm hover:shadow-md border border-[#E5E7EB]"
                            : "border-2 border-[#1E6BFF] text-[#1E6BFF] hover:bg-[#1E6BFF]/5"
                        }`}
                      style={
                        plan.popular 
                        ? { background: 'linear-gradient(90deg, #1E6BFF 0%, #1D69FB 10%, #1C67F7 20%, #1B65F3 30%, #1A63EF 40%, #1961EB 50%, #195FE7 60%, #185DE4 70%, #175BE0 80%, #1659DC 90%, #1557D8 100%)' } 
                        : plan.dark 
                        ? { background: 'linear-gradient(90deg, #FFFFFF 0%, #F9FAFB 100%)' }
                        : {}
                      }
                    >
                      {plan.buttonText}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center text-[13px] text-[#64748B] font-medium max-w-3xl mx-auto leading-relaxed"
        >
          <span className="font-bold text-[#071C3F]">Note:</span> Credits validity will expire based on either allocated credit usage completion or the tenure validity period, whichever occurs first.
        </motion.p>

        {/* Feature Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10"
        >
          <h3 className="text-3xl font-inter font-bold text-[#1E293B] mb-8 text-center uppercase">
            Compare  Features  by  Plan
          </h3>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
            <div className="overflow-x-auto scrollbar-hide">
              <div className="min-w-[800px] lg:min-w-full">
                {/* Table Header */}
                <div className="bg-white border-b-2 border-[#E2E8F0]">
              <div className="grid grid-cols-5 gap-4 px-6 py-5">
                <div>
                  <p className="text-md font-bold text-[#175BE0]">
                    Feature
                  </p>
                </div>

                {plans.map((plan) => (
                  <div key={plan.name} className="text-center">
                    <p className="text-md font-bold text-[#1E293B] ">
                      {plan.name.charAt(0).toUpperCase() + plan.name.slice(1).toLowerCase()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Categories */}
            {featureCategories.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                {/* Category Title */}
                {category.category && (
                  <div className="bg-gradient-to-r from-[#3B82F6]/5 to-transparent px-6 py-4 border-t-2 border-gray-100">
                    <h4 className="text-base font-bold text-[#1E293B] uppercase tracking-wide">
                      {category.category}
                    </h4>
                  </div>
                )}

                {/* Features */}
                {category.items.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="grid grid-cols-5 gap-4 px-6 py-5 border-t border-gray-100 hover:bg-[#F8FAFC] transition-colors"
                  >
                    {/* Feature Name */}
                    <div>
                      <p className="text-sm font-semibold text-[#175BE0] mb-1">
                        {feature.name}
                      </p>

                      {feature.description && (
                        <p className="text-xs text-[#64748B] leading-relaxed font-medium">
                          {feature.description}
                        </p>
                      )}
                    </div>

                    {/* Plan Values */}
                    {[
                      feature.starter,
                      feature.growth,
                      feature.prof,
                      feature.ent,
                    ].map((value, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-center"
                      >
                        {value === true ? (
                          <Check className="w-5 h-5 text-green-500" />
                        ) : value === false || value === '-' ? (
                          <X className="w-5 h-5 text-red-500" />
                        ) : (
                          <span className="text-sm font-bold text-[#475569]">{value}</span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
