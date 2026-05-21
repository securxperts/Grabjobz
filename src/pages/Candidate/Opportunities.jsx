import React from 'react';
import { motion } from "framer-motion";
import {
  Code,
  Heart,
  DollarSign,
  TrendingUp,
  Wrench,
  Globe,
  Plane,
  PenTool,
  ArrowUpRight,
  Info,
} from "lucide-react";

const categoriesData = [
  {
    id: 1,
    icon: Code,
    name: "IT & Technology",
    jobs: "12,400+",
    desc: "Software, cloud, cybersecurity, and tech roles across startups and enterprise companies",
    size: "large",
    variant: 1,
  },
  {
    id: 2,
    icon: Heart,
    name: "Healthcare & Pharma",
    jobs: "3,900+",
    desc: "Clinical, medical, research, and pharmaceutical positions across hospitals and labs",
    size: "small",
    variant: 2,
  },
  {
    id: 3,
    icon: DollarSign,
    name: "Banking & Finance",
    jobs: "6,200+",
    desc: "Accounting, investment, fintech, and financial services roles across leading institutions",
    size: "small",
    variant: 3,
  },
  {
    id: 4,
    icon: TrendingUp,
    name: "Sales & Marketing",
    jobs: "9,100+",
    desc: "Growth, branding, digital marketing, and sales roles across industries and markets",
    size: "large",
    variant: 4,
  },
  {
    id: 5,
    icon: Plane,
    name: "Gulf Opportunities",
    jobs: "2,800+",
    desc: "Curated jobs across UAE, Saudi Arabia, Qatar, and other high-demand Gulf regions",
    size: "medium",
    variant: 5,
  },
  {
    id: 6,
    icon: Globe,
    name: "Remote & Hybrid Jobs",
    jobs: "14,000+",
    desc: "Flexible work-from-home and hybrid roles across every domain and experience level",
    size: "large",
    variant: 6,
  },
  {
    id: 7,
    icon: Wrench,
    name: "Core Engineering",
    jobs: "5,400+",
    desc: "Civil, mechanical, electrical, and structural roles across infrastructure and manufacturing",
    size: "small",
    variant: 7,
  },
  {
    id: 8,
    icon: PenTool,
    name: "Design & Creative",
    jobs: "2,600+",
    desc: "UI/UX, graphic design, content, and creative roles for agencies and product teams",
    size: "small",
    variant: 8,
  },
];

export default function Opportunities() {
  return (
    <section className="py-16 px-6 bg-[#F7F9FC]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-[#E8F0F7] rounded-full shadow-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="w-5 h-5 bg-[#042C53] rounded-full flex items-center justify-center">
              <Info className="w-3 h-3 text-white" />
            </div>
            <span className="text-[#042C53] font-bold text-sm tracking-wide">
              OPPORTUNITIES
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            className="text-5xl lg:text-6xl font-black mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#042C53] uppercase">Explore Top</span>
            <br />
            <span className="relative inline-block mt-2 mb-4">
              <span className="text-[#042C53] uppercase">Job Categories</span>
              <div className="absolute -bottom-5 left-0 right-0 h-1.5 bg-[#185FA5] rounded-full" />
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="text-gray-600 text-xl font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-[#185FA5] font-bold "></span> Discover verified job opportunities across India’s fastest-growing industries and global hiring markets.<span className="text-[#185FA5] font-bold "></span>
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-8 gap-4 auto-rows-[200px]">
          {categoriesData.map((category, index) => {
            const Icon = category.icon;

            let colSpan = "col-span-8";
            let rowSpan = "row-span-1";

            if (category.size === "large") {
              colSpan = "col-span-8 md:col-span-4";
              rowSpan = "row-span-1";
            } else if (category.size === "small") {
              colSpan = "col-span-8 md:col-span-2";
              rowSpan = "row-span-1";
            } else if (category.size === "medium") {
              colSpan = "col-span-8 md:col-span-4";
              rowSpan = "row-span-1";
            }

            return (
              <motion.div
                key={index}
                className={`${colSpan} ${rowSpan} group cursor-pointer`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div 
                  className="relative h-full rounded-3xl p-7 overflow-hidden transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(24,95,165,0.2)] group-hover:-translate-y-1"
                  style={{ 
                    background: (category.id === 4 || category.id === 7)
                      ? 'linear-gradient(135deg, #185FA5 0%, #165B9F 7.14%, #155799 14.29%, #135493 21.43%, #12508D 28.57%, #104C87 35.71%, #0E4881 42.86%, #0D457B 50%, #0B4175 57.14%, #0A3D6F 64.29%, #083A69 71.43%, #073664 78.57%, #06335E 85.71%, #052F59 92.86%, #042C53 100%)'
                      : 'linear-gradient(to bottom right, #185FA5, #042C53)'
                  }}
                >

                  {/* Visual Variants (Preserving your custom decorations) */}
                  {category.variant === 1 && (
                    <>
                      <div className="absolute -top-16 -right-16 w-40 h-40 border-[20px] border-white/10 rounded-full" />
                      <div className="absolute top-1/2 -left-8 w-20 h-20 border-[12px] border-white/5 rounded-full" />
                    </>
                  )}
                  {category.variant === 2 && (
                    <>
                      <div className="absolute top-0 right-0 w-24 h-24 bg-white/10" style={{ clipPath: "polygon(100% 0, 100% 100%, 0 0)" }} />
                      <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5" style={{ clipPath: "polygon(0 100%, 100% 100%, 0 0)" }} />
                    </>
                  )}
                  {category.variant === 3 && (
                    <>
                      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "repeating-linear-gradient(45deg, white 0, white 2px, transparent 2px, transparent 20px)" }} />
                      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-white/10 to-transparent rounded-tl-full" />
                    </>
                  )}
                  {category.variant === 4 && (
                    <>
                      {/* Background Glows */}
                      <div className="absolute -top-10 left-1/4 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
                      <div className="absolute -bottom-10 right-1/4 w-40 h-40 bg-white/5 rounded-full blur-[60px]" />
                      
                      {/* Small Bubbles Scatter */}
                      <div className="absolute top-4 right-10 w-4 h-4 bg-white/40 rounded-full border border-white/30" />
                      <div className="absolute top-12 left-8 w-2 h-2 bg-white/30 rounded-full" />
                      <div className="absolute bottom-10 right-20 w-5 h-5 bg-white/20 rounded-full border border-white/20 blur-[1px]" />
                      <div className="absolute top-1/2 left-4 w-4 h-4 bg-white/30 rounded-full blur-[0.5px]" />
                      <div className="absolute bottom-6 left-1/3 w-3 h-3 bg-white/40 rounded-full" />
                      <div className="absolute top-2/3 right-6 w-4 h-4 bg-white/25 rounded-full border border-white/10" />
                      <div className="absolute bottom-12 left-1/2 w-2 h-2 bg-white/50 rounded-full" />
                      <div className="absolute top-8 right-1/4 w-5 h-5 bg-white/15 rounded-full blur-sm" />
                      <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-white/30 rounded-full" />
                    </>
                  )}
                  {category.variant === 5 && (
                    <>
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                      <div className="absolute -right-8 top-1/4 w-24 h-24 border-4 border-white/10 rotate-45" />
                    </>
                  )}
                  {category.variant === 6 && (
                    <>
                      <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(circle at 2.5px 2.5px, white 2.5px, transparent 0)", backgroundSize: "20px 20px" }} />
                    </>
                  )}
                  {category.variant === 7 && (
                    <>
                      {/* Background Glows */}
                      <div className="absolute -top-10 left-1/4 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
                      <div className="absolute -bottom-10 right-1/4 w-40 h-40 bg-white/5 rounded-full blur-[60px]" />
                      
                      {/* Small Bubbles Scatter */}
                      <div className="absolute top-4 right-10 w-4 h-4 bg-white/40 rounded-full border border-white/30" />
                      <div className="absolute top-12 left-8 w-2 h-2 bg-white/30 rounded-full" />
                      <div className="absolute bottom-10 right-20 w-5 h-5 bg-white/20 rounded-full border border-white/20 blur-[1px]" />
                      <div className="absolute top-1/2 left-4 w-4 h-4 bg-white/30 rounded-full blur-[0.5px]" />
                      <div className="absolute bottom-6 left-1/3 w-3 h-3 bg-white/40 rounded-full" />
                      <div className="absolute top-2/3 right-6 w-4 h-4 bg-white/25 rounded-full border border-white/10" />
                      <div className="absolute bottom-12 left-1/2 w-2 h-2 bg-white/50 rounded-full" />
                      <div className="absolute top-8 right-1/4 w-5 h-5 bg-white/15 rounded-full blur-sm" />
                      <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-white/30 rounded-full" />
                    </>
                  )}
                  {category.variant === 8 && (
                    <>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-[30px] border-white/5 rounded-full" />
                    </>
                  )}

                  {/* 1. Info Trigger (Peer) */}
                  <div className="absolute top-6 right-6 z-30 group/info peer/info">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 cursor-help opacity-0 group-hover:opacity-100 group-hover/info:opacity-0 transition-all duration-300">
                      <Info className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* 2. Front Content (Fades out when Info is hovered) */}
                  <div className="absolute inset-0 p-7 z-10 flex flex-col justify-end transition-all duration-500 peer-hover/info:opacity-0 peer-hover/info:scale-95 peer-hover/info:pointer-events-none">
                    {/* Icon */}
                    <div className="absolute top-7 left-7">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 shadow-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    <h3 className="text-white font-black text-xl mb-1 drop-shadow-md">
                      {category.name}
                    </h3>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-white font-black text-3xl drop-shadow-md">
                        {category.jobs}
                      </span>
                      <span className="text-white/70 text-xs font-bold uppercase tracking-wider">
                        Jobs
                      </span>
                    </div>
                  </div>

                  {/* 3. Description Overlay (Fades in when Info is hovered) */}
                  <div className="absolute inset-0 p-8 z-20 flex flex-col items-center justify-center text-center opacity-0 scale-105 pointer-events-none transition-all duration-500 peer-hover/info:opacity-100 peer-hover/info:scale-100 bg-[#042C53]/95 backdrop-blur-2xl rounded-3xl border border-white/10">
                    <p className="text-white text-sm md:text-base font-bold leading-relaxed max-w-[280px]">
                      {category.desc}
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
