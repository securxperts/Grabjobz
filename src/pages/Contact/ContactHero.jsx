import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronRight, Brain, Users, MessageCircle, Network } from 'lucide-react';

const ContactHero = () => {
  return (
    <section
      className="min-h-[70vh] flex items-center justify-center px-4 py-12"
      style={{ background: 'linear-gradient(135deg, rgba(0, 128, 255, 0.5), rgba(239, 246, 255, 0.5) 60%, #FFFFFF 90%)' }}
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-xl border border-[#31D6FF]/30"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(49, 214, 255, 0.2)',
                  '0 0 40px rgba(49, 214, 255, 0.4)',
                  '0 0 20px rgba(49, 214, 255, 0.2)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Sparkles className="w-4 h-4 text-[#0D47FF]" />
              <span className="text-sm text-[#021B5B]">AI-Powered Recruitment Platform</span>
            </motion.div>

            <h1 className="text-6xl lg:text-6xl leading-tight font-black">
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(90deg, #185FA5 0%, #155799 6%, #12508D 12%, #0E4881 18%, #0B4175 24%, #083A69 30%, #06335E 36%, #042C53 42%, #06335E 48%, #083A69 54%, #0B4175 60%, #0E4881 66%, #12508D 72%, #155799 78%, #185FA5 100%), linear-gradient(0deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0))'
                }}
              >
                Build Smarter
              </span>
              {' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(90deg, #0D7CFF 0%, #0D7AFB 12.5%, #0D78F7 25%, #0C76F3 37.5%, #0C74EF 50%, #0C73EC 62.5%, #0C71E8 75%, #0B6FE4 87.5%, #0B6DE0 100%), linear-gradient(0deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0))'
                }}
              >
                Hiring with GrabJobZ
              </span>
              <br />
            </h1>

            <p className="text-lg text-[#021B5B]/70 leading-relaxed max-w-xl">
              Whether you're a recruiter, hiring company, candidate, freelancer, or regional distribution partner GrabJobZ helps you connect, hire, and grow faster with AI-powered recruitment solutions.

            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#0D47FF] to-[#1E90FF] text-white rounded-2xl font-medium shadow-lg shadow-[#0D47FF]/30 hover:shadow-xl hover:shadow-[#0D47FF]/50 transition-all duration-300 flex items-center gap-2"
                onClick={() => {
                  document.getElementById('user-type-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Talk to Our Team
                <ChevronRight className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/60 backdrop-blur-xl border-2 border-[#0D47FF]/30 text-[#0D47FF] rounded-2xl font-medium hover:bg-white/80 transition-all duration-300"
                onClick={() => {
                  document.getElementById('user-type-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Book a Live Demo
              </motion.button>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square mt-5">
              {/* Central AI Hub */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{
                  rotate: 360,
                }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#0D47FF] to-[#31D6FF] flex items-center justify-center shadow-2xl shadow-[#0D47FF]/50">
                  <Brain className="w-20 h-20 text-white" />
                </div>
              </motion.div>

              {/* Orbiting Elements */}
              {[
                { icon: Users, delay: 0, color: '#0D47FF' },
                { icon: MessageCircle, delay: 2, color: '#1E90FF' },
                { icon: Network, delay: 4, color: '#31D6FF' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="absolute inset-0"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                    delay: item.delay,
                  }}
                >
                  <motion.div
                    className="absolute top-[5%] md:top-[15%] left-1/2 -translate-x-1/2 w-16 h-16 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/40 flex items-center justify-center shadow-lg"
                    animate={{
                      rotate: -360,
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                      delay: item.delay,
                    }}
                  >
                    <item.icon className="w-8 h-8" style={{ color: item.color }} />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
