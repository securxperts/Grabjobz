import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserCircle, Globe, Zap, ArrowRight } from 'lucide-react';
 
const ProfileTypeSelection = ({ selectedUserType, setSelectedUserType, setSelectedRecruiterType }) => {
  return (
    <div id="user-type-section" className="w-full">
      <div className="w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl lg:text-3xl font-bold text-[#021B5B] mb-2 uppercase">
            Choose Your Profile
          </h2>
          <p className="text-base text-[#021B5B]/70">
            Select the option that best describes you
          </p>
        </motion.div>
 
        <div className="flex flex-col gap-5 mx-auto w-full">
          {[
            {
              type: 'recruiter',
              icon: Users,
              title: 'Recruiter',
              description: 'For Hiring companies and recruitment professionals',
              gradient: 'from-[#0D47FF] to-[#1E90FF]',
            },
            {
              type: 'candidate',
              icon: UserCircle,
              title: 'Candidate',
              description: 'For job seekers and independent professionals looking for opportunities.',
              gradient: 'from-[#1E90FF] to-[#31D6FF]',
            },
            {
              type: 'distributor',
              icon: Globe,
              title: 'Authorised Regional Sales Distributor Partner',
              description: 'Partner with GrabJobZ to expand recruitment solutions in your region',
              gradient: 'from-[#0D47FF] to-[#31D6FF]',
            },
          ].map((card, index) => (
            <motion.div
              key={card.type}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => {
                setSelectedUserType(card.type);
                setSelectedRecruiterType(null);
                // On mobile, scroll to form
                if (window.innerWidth < 1024) {
                  setTimeout(() => {
                    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 300);
                }
              }}
              className="relative cursor-pointer group w-full"
            >
              <div
                className={`w-full p-5 flex flex-row items-center gap-4 text-left rounded-2xl bg-white border-2 transition-all duration-300 ${
                  selectedUserType === card.type
                    ? 'border-[#0D47FF] shadow-lg shadow-[#0D47FF]/10'
                    : 'border-blue-100/50 hover:border-blue-300 shadow-sm hover:shadow-md'
                }`}
              >
                <motion.div
                  className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center shadow-md relative overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient}`} />
                  <card.icon className="w-6 h-6 text-white relative z-10" />
                </motion.div>
 
                <div className="flex flex-col flex-1">
                  <h3 className="text-[17px] font-bold text-[#021B5B] mb-0.5 leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-[#021B5B]/70 text-[13px] leading-relaxed m-0 pr-2">
                    {card.description}
                  </p>
                </div>
               
                <div className={`flex items-center shrink-0 ml-2 text-[13px] font-bold transition-all duration-300 ${
                  selectedUserType === card.type ? 'text-[#0D47FF]' : 'text-[#021B5B]/40 group-hover:text-[#0D47FF]'
                }`}>
                  <span className="mr-1.5">{selectedUserType === card.type ? 'Selected' : 'Talk to us'}</span>
                  {selectedUserType === card.type ? (
                    <div className="w-7 h-7 rounded-full bg-[#0D47FF] flex items-center justify-center shadow-md ml-1">
                      <Zap className="w-3.5 h-3.5 text-white" />
                    </div>
                  ) : (
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
 
export default ProfileTypeSelection;
