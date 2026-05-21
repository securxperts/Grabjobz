import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import PhoneInput from '../../components/PhoneInput';

const FreelancerRecruiterForm = ({ formData, handleChange, handleSubmit }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 md:p-5 rounded-2xl bg-white border border-white/20 shadow-2xl shadow-[#0D47FF]/20"
    >
      <h3 className="text-lg font-bold text-[#021B5B] mb-3.5 flex items-center gap-2">
        <div className="w-1.5 h-5 bg-[#0D47FF] rounded-full" />
        Freelancer Recruiter Details
      </h3>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#021B5B]/80">Full Name*</label>
          <input
            required
            type="text"
            name="fullName"
            value={formData.fullName}
            maxLength="50"
            onChange={handleChange}
            onInput={(e) => e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, '')}
            className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
            placeholder="Your full name"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#021B5B]/80">Phone Number*</label>
          <PhoneInput
            name="phone"
            value={formData.phone}
            onPhoneChange={handleChange}
            required
            placeholder="1 (702) 123-4567"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#021B5B]/80">Professional Email ID*</label>
          <input
            required
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
            placeholder="your@email.com"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#021B5B]/80">Preferred Date for Contact*</label>
          <input
            required
            type="date"
            name="availabilityDate"
            min={new Date().toISOString().split('T')[0]}
            max="9999-12-31"
            value={formData.availabilityDate}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#021B5B]/80">Alternate Contact Number (Optional)</label>
          <PhoneInput
            name="alternatePhone"
            value={formData.alternatePhone}
            onPhoneChange={handleChange}
            placeholder="Alternate phone number"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#021B5B]/80">How Did You Hear About Us?*</label>
          <div className="relative">
            <select
              required
              name="heardAbout"
              value={formData.heardAbout}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none appearance-none"
            >
              <option value="">Select option</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Instagram">Instagram</option>
              <option value="Google">Google</option>
              <option value="Friend/Referral">Friend/Referral</option>
              <option value="Other">Other</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0D47FF] pointer-events-none" />
          </div>
        </div>

        {/* Conditional Referral Fields */}
        <AnimatePresence>
          {formData.heardAbout === 'Friend/Referral' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:col-span-2 grid md:grid-cols-2 gap-6 overflow-hidden"
            >
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#021B5B]/80">Referred Name*</label>
                <input
                  required
                  type="text"
                  name="referredName"
                  value={formData.referredName}
                  maxLength="50"
                  onChange={handleChange}
                  onInput={(e) => e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, '')}
                  className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
                  placeholder="Enter name of person who referred you"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#021B5B]/80">Referrer ID / Type*</label>
                <input
                  required
                  type="text"
                  name="referrerId"
                  value={formData.referrerId}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
                  placeholder="Enter Referrer ID or relation"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-2 md:col-span-2">
          <label className="text-xs font-semibold text-[#021B5B]/80">Requirement / Message*</label>
          <textarea
            required
            name="message"
            value={formData.message}
            onChange={handleChange}
            maxLength="200"
            rows="4"
            className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none resize-none"
            placeholder="How can we help you?"
          ></textarea>
          <div className="text-right text-xs text-[#021B5B]/50 mt-1">
            {formData.message?.length || 0}/200 characters
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              required
              type="checkbox"
              name="agreedToTerms"
              checked={formData.agreedToTerms}
              onChange={handleChange}
              className="mt-1 w-5 h-5 rounded border-[#0D47FF]/30 text-[#0D47FF] focus:ring-[#0D47FF]/20 transition-all"
            />
            <span className="text-sm text-[#021B5B]/70 group-hover:text-[#021B5B] transition-colors leading-relaxed">
              I agree to the <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-[#0D47FF] hover:underline">Terms & Conditions</a>
            </span>
          </label>

          <motion.button
            whileHover={formData.agreedToTerms ? { scale: 1.02 } : {}}
            whileTap={formData.agreedToTerms ? { scale: 0.98 } : {}}
            type="submit"
            disabled={!formData.agreedToTerms}
            className={`w-full py-2.5 bg-gradient-to-r from-[#0D47FF] to-[#1E90FF] text-white rounded-2xl font-bold text-base shadow-xl transition-all duration-300 ${!formData.agreedToTerms ? 'opacity-50 cursor-not-allowed grayscale' : 'shadow-[#0D47FF]/30 hover:shadow-2xl hover:shadow-[#0D47FF]/50'}`}
          >
            Submit Details
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default FreelancerRecruiterForm;
