import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Stories() {
  const scrollRef = useRef(null);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Head of Talent Acquisition",
      company: "TechCorp",
      image: "https://i.pravatar.cc/150?u=sarah",
      content:
        "GrabJobZ reduced our hiring cycle from weeks to just a few days. The AI-powered candidate matching quality is exceptional, and nearly every shortlisted profile was interview-ready.",
      rating: 5,
    },
    {
      name: "Marcus Rodriguez",
      role: "Senior Recruiter",
      company: "NovaBuild",
      image: "https://i.pravatar.cc/150?u=michael",
      content:
        "The verified candidate data, intelligent match scoring, and outreach automation outperform every recruitment platform we’ve previously used.",
      rating: 5,
    },
    {
      name: "Priya Mehta",
      role: "Talent Partner",
      company: "ScaleUp Ventures",
      image: "https://i.pravatar.cc/150?u=emily",
      content:
        "The AI recruitment assistant alone saves our team countless hours every week. We simply describe the role, and GrabJobZ builds a high-quality shortlist instantly.",
      rating: 5,
    },
  ];

  return (
    <section className="relative py-12 lg:py-16 bg-white overflow-hidden">
      {/* Background Blur Effects */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"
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
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F172B] mb-4 uppercase tracking-tight">
            Loved by Modern Hiring Teams
          </h2>

          <p className="text-lg md:text-xl text-[#45556C] max-w-2xl mx-auto font-medium">
            Join thousands of recruiters transforming the way they source and hire talent with GrabJobZ.
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <div className="relative">
          {/* Left Gradient */}

          {/* Right Gradient */}

          {/* Cards */}
          <motion.div
            ref={scrollRef}
            className="flex flex-col md:flex-row gap-6 md:overflow-x-auto pb-3 scrollbar-hide"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.5,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group flex-shrink-0 w-full md:w-[390px] p-6 md:p-10 rounded-[40px] bg-white border border-[#E2E8F0] hover:border-blue-100 hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
              >
                {/* Stars */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      whileHover={{
                        scale: 1.2,
                      }}
                    >
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    </motion.div>
                  ))}
                </div>

                {/* Quote Icon */}
                <motion.div
                  whileHover={{
                    rotate: 10,
                    scale: 1.05,
                  }}
                  className="mb-3"
                >
                  <Quote className="w-10 h-10 text-[#BEDBFF] group-hover:text-[#BEDBFF] transition-colors" />
                </motion.div>

                {/* Content */}
                <p className="text-slate-600 mb-5 leading-relaxed text-[16px] md:text-[16px] font-medium italic">
                  "{testimonial.content}"
                </p>

                {/* User */}
                <div className="flex items-center gap-4 mt-auto">
                  {/* Image */}
                  <motion.div
                    whileHover={{
                      scale: 1.08,
                    }}
                    className="w-12 h-12 rounded-full overflow-hidden   shadow-md  transition-all"
                  >
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Info */}
                  <div>
                    <h4 className="font-bold text-[#0F172B] text-lg">
                      {testimonial.name}
                    </h4>

                    <p className="text-xs font-medium text-[#45556C]">
                      {testimonial.role} at{" "}
                      {testimonial.company}
                    </p>
                  </div>
                </div>

                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-50/20 to-transparent pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
