import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import PhoneInput from '../../components/PhoneInput';

const CompanyRecruiterForm = ({ formData, handleChange, handleSubmit }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 md:p-5 rounded-2xl bg-white border border-white/20 shadow-2xl shadow-[#0D47FF]/20"
    >
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Section 1: Company Details */}
        <div className="space-y-2">
          <h3 className="text-base font-bold text-[#021B5B] flex items-center gap-2">
            <div className="w-1.5 h-4.5 bg-[#0D47FF] rounded-full" />
            Company Details
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#021B5B]/80">Company Name*</label>
              <input
                required
                type="text"
                name="companyName"
                value={formData.companyName}
                maxLength="50"
                onChange={handleChange}
                onInput={(e) => e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, '')}
                className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
                placeholder="Enter company name"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#021B5B]/80">Recruiter Name*</label>
              <input
                required
                type="text"
                name="recruiterName"
                value={formData.recruiterName}
                maxLength="50"
                onChange={handleChange}
                onInput={(e) => e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, '')}
                className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
                placeholder="Enter recruiter full name"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#021B5B]/80">Designation*</label>
              <input
                required
                type="text"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
                placeholder="Your designation"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#021B5B]/80">Point of Contact Name*</label>
              <input
                required
                type="text"
                name="pocName"
                value={formData.pocName}
                maxLength="50"
                onChange={handleChange}
                onInput={(e) => e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, '')}
                className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
                placeholder="Enter POC name"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#021B5B]/80">Company Size*</label>
              <div className="relative">
                <select
                  required
                  name="companySize"
                  value={formData.companySize}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none appearance-none"
                >
                  <option value="">Select company size</option>
                  <option>1-10 employees</option>
                  <option>11-50 employees</option>
                  <option>51-200 employees</option>
                  <option>201-500 employees</option>
                  <option>500+ employees</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0D47FF] pointer-events-none" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#021B5B]/80">Industry Type*</label>
              <div className="relative">
                <select
                  required
                  name="industryType"
                  value={formData.industryType}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none appearance-none"
                >
                  <option value="">Select industry</option>
                  <option>Technology</option>
                  <option>Healthcare</option>
                  <option>Finance</option>
                  <option>Education</option>
                  <option>Manufacturing</option>
                  <option>Others</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0D47FF] pointer-events-none" />
              </div>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-semibold text-[#021B5B]/80">Location*</label>
              <input
                required
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                onInput={(e) => e.target.value = e.target.value.replace(/[^A-Za-z\s,]/g, '')}
                className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
                placeholder="City, Country"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Contact Information */}
        <div className="space-y-2">
          <h3 className="text-base font-bold text-[#021B5B] flex items-center gap-2">
            <div className="w-1.5 h-4.5 bg-[#0D47FF] rounded-full" />
            Contact Information
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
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
              <label className="text-xs font-semibold text-[#021B5B]/80">Official Email ID*</label>
              <input
                required
                type="email"
                name="officialEmail"
                value={formData.officialEmail}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
                placeholder="official@company.com"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#021B5B]/80">Personal Email ID (Optional)</label>
              <input
                type="email"
                name="personalEmail"
                value={formData.personalEmail}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
                placeholder="personal@email.com"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#021B5B]/80">Company Website (Optional)</label>
              <input
                type="url"
                name="companyWebsite"
                value={formData.companyWebsite}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none"
                placeholder="https://www.company.com"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Availability */}
        <div className="space-y-2">
          <h3 className="text-base font-bold text-[#021B5B] flex items-center gap-2">
            <div className="w-1.5 h-4.5 bg-[#0D47FF] rounded-full" />
            Availability
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#021B5B]/80">Available Date for Call*</label>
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
              <label className="text-xs font-semibold text-[#021B5B]/80">Preferred Time Slot*</label>
              <div className="relative">
                <select
                  required
                  name="timeSlot"
                  value={formData.timeSlot}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none appearance-none"
                >
                  <option value="">Select time slot</option>
                  <option value="AM">AM (Morning)</option>
                  <option value="PM">PM (Afternoon)</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0D47FF] pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Additional Information */}
        <div className="space-y-2">
          <h3 className="text-base font-bold text-[#021B5B] flex items-center gap-2">
            <div className="w-1.5 h-4.5 bg-[#0D47FF] rounded-full" />
            Additional Information
          </h3>
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#021B5B]/80">Hiring Requirement (Optional)</label>
              <textarea
                name="hiringRequirement"
                value={formData.hiringRequirement}
                onChange={handleChange}
                maxLength="200"
                rows="3"
                className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none resize-none"
                placeholder="Enter job role or hiring needs"
              />
              <div className="text-right text-xs text-[#021B5B]/50 mt-1">
                {formData.hiringRequirement?.length || 0}/200 characters
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#021B5B]/80">Additional Notes (Optional)</label>
              <textarea
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleChange}
                maxLength="200"
                rows="3"
                className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none resize-none"
                placeholder="Write additional details"
              />
              <div className="text-right text-xs text-[#021B5B]/50 mt-1">
                {formData.additionalNotes?.length || 0}/200 characters
              </div>
            </div>
          </div>
        </div>

        {/* Section 5: Declaration */}
        <div className="space-y-4">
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
              I agree to the <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-[#0D47FF] hover:underline">Terms & Conditions</a> and <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-[#0D47FF] hover:underline">Privacy Policy</a>.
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

export default CompanyRecruiterForm;
