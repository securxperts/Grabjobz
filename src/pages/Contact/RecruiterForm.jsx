import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Briefcase } from 'lucide-react';
import CompanyRecruiterForm from './CompanyRecruiterForm';
import FreelancerRecruiterForm from './FreelancerRecruiterForm';

const RecruiterForm = ({ formData, handleChange, handleSubmit, selectedRecruiterType, setSelectedRecruiterType, setFormData }) => {
  return (
    <div className="space-y-3">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-[#021B5B] mb-1.5 uppercase">
          Recruiter Information
        </h2>
        <p className="text-sm text-[#021B5B]/70">
          Select your recruiter type
        </p>
      </div>

      <div className="max-w-xs mx-auto grid md:grid-cols-2 gap-2">
        {[
          { type: 'company', title: 'Company', icon: Building2 },
          { type: 'freelancer_recruiter', title: 'Freelancer Recruiter', icon: Briefcase },
        ].map((option) => (
          <motion.button
            key={option.type}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setSelectedRecruiterType(option.type)}
            className={`p-2 rounded-xl border-2 transition-all duration-300 ${selectedRecruiterType === option.type
              ? 'bg-gradient-to-br from-[#0D47FF] to-[#1E90FF] text-white border-[#0D47FF]'
              : 'bg-white/60 backdrop-blur-xl border-[#0D47FF]/30 text-[#021B5B] hover:border-[#0D47FF]/70 hover:shadow-md hover:shadow-[#0D47FF]/10'
              }`}
          >
            <option.icon className={`w-4 h-4 mx-auto mb-1 ${selectedRecruiterType === option.type ? 'text-white' : 'text-[#0D47FF]'}`} />
            <h3 className="text-[11px] font-bold">{option.title}</h3>
          </motion.button>
        ))}
      </div>

      {/* Company Form */}
      {selectedRecruiterType === 'company' && (
        <CompanyRecruiterForm formData={formData} handleChange={handleChange} handleSubmit={handleSubmit} />
      )}

      {/* Freelancer Recruiter Form */}
      {selectedRecruiterType === 'freelancer_recruiter' && (
        <FreelancerRecruiterForm formData={formData} handleChange={handleChange} handleSubmit={handleSubmit} />
      )}
    </div>
  );
};

export default RecruiterForm;
