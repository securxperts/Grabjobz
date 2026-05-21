import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { submitFreelancerForm, submitCompanyForm, submitDistributorForm, submitCandidateForm } from './contactApi';
import { Zap, ChevronRight, Calendar } from 'lucide-react';
import ContactHero from './ContactHero';
import ProfileTypeSelection from './ProfileTypeSelection';
import RecruiterForm from './RecruiterForm';
import CandidateForm from './CandidateForm';
import DistributorForm from './DistributorForm';

export default function Contact() {
  useEffect(() => {
    document.title = "Contact GrabJobZ – AI Recruitment Support";
    const updateMeta = (name, content) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) { meta = document.createElement('meta'); meta.name = name; document.head.appendChild(meta); }
      meta.setAttribute('content', content);
    };
    updateMeta('description', 'Reach out to the GrabJobZ team for support, demos, or enterprise hiring solutions. Our recruitment experts are ready to help you hire smarter with AI.');
    updateMeta('keywords', 'contact recruitment platform, GrabJobZ support, hiring software demo');
  }, []);

  const [selectedUserType, setSelectedUserType] = useState(null);
  const [selectedRecruiterType, setSelectedRecruiterType] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  
  const initialFormState = {
    fullName: '', email: '', phone: '+91', location: '', message: '',
    companyName: '', recruiterName: '', designation: '', pocName: '',
    companySize: '', industryType: '', officialEmail: '', personalEmail: '',
    companyWebsite: '', availabilityDate: '', timeSlot: '', hiringRequirement: '',
    additionalNotes: '', agreedToTerms: false, expertise: '', experience: '',
    portfolioUrl: '', availabilityStatus: 'Immediately', interestLocation: '',
    planOpting: 'Starter Plan', preferredLanguage: '', alternatePhone: '+91',
    heardAbout: '', referredName: '', referrerId: ''
  };
  const [formData, setFormData] = useState(initialFormState);

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  
  const resetForm = () => {
    setSelectedUserType(null); setSelectedRecruiterType(null); setFormData(initialFormState);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- Freelancer Recruiter API call ---
    if (selectedRecruiterType === 'freelancer_recruiter') {
      try {
        const response = await submitFreelancerForm(formData);

        if (!response.ok) {
          const err = await response.json().catch(() => ({}));
          console.error('Freelancer form submission failed:', err);
          alert('Something went wrong. Please try again.');
          return;
        }

        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          resetForm();
        }, 5000);
      } catch (error) {
        console.error('Network error submitting freelancer form:', error);
        alert('Network error. Please check your connection and try again.');
      }
      return;
    }
    // --- Company Recruiter API call ---
    if (selectedRecruiterType === 'company') {
      try {
        const response = await submitCompanyForm(formData);
        if (!response.ok) {
          const err = await response.json().catch(() => ({}));
          console.error('Company recruiter form submission failed:', err);
          alert('Something went wrong. Please try again.');
          return;
        }
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          resetForm();
        }, 5000);
      } catch (error) {
        console.error('Network error submitting company recruiter form:', error);
        alert('Network error. Please check your connection and try again.');
      }
      return;
    }
    // --- Distributor API call ---
    if (selectedUserType === 'distributor') {
      try {
        const response = await submitDistributorForm(formData);

        if (!response.ok) {
          const err = await response.json().catch(() => ({}));
          console.error('Distributor form submission failed:', err);
          alert('Something went wrong. Please try again.');
          return;
        }
      setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          resetForm();
        }, 5000);
    } catch (error) {
        console.error('Network error submitting distributor form:', error);
        alert('Network error. Please check your connection and try again.');
      }
      return;
    }
    // --- Candidate API call ---
    if (selectedUserType === 'candidate') {
      try {
        const response = await submitCandidateForm(formData);

        if (!response.ok) {
          const err = await response.json().catch(() => ({}));
          console.error('Candidate form submission failed:', err);
          alert('Something went wrong. Please try again.');
          return;
        }
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          resetForm();
        }, 5000);
      } catch (error) {
        console.error('Network error submitting candidate form:', error);
      alert('Network error. Please check your connection and try again.');
    }
      return;
    }
    // --- Default behaviour for other form types ---
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      resetForm();
    }, 5000);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F6F8FC] via-white to-[#F6F8FC] overflow-x-hidden relative">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #31D6FF 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #0D47FF 0%, transparent 70%)',
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#31D6FF] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      {/* Main Content */}
      <div className="relative z-10">
        <ContactHero />
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-16 flex flex-col lg:flex-row gap-6 lg:gap-8 items-start relative z-10">
          {/* Left Side: Cards Container */}
          <div className={`transition-all duration-700 ease-in-out w-full flex justify-center lg:block ${selectedUserType ? 'lg:w-[35%]' : 'lg:w-[45%] mx-auto'}`}>
            <div className="w-full relative">
              <ProfileTypeSelection
                selectedUserType={selectedUserType}
                setSelectedUserType={setSelectedUserType}
                setSelectedRecruiterType={setSelectedRecruiterType}
              />
            </div>
          </div>
          {/* Right Side: Form Container */}
          {selectedUserType && (
            <div className="w-full lg:w-[65%] transition-all duration-700 ease-in-out h-full">
              <div id="form-section" className="h-full relative">
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative z-10"
                >
                  {selectedUserType === 'recruiter' && (
                    <RecruiterForm
                      formData={formData}
                      handleChange={handleChange}
                      handleSubmit={handleSubmit}
                      selectedRecruiterType={selectedRecruiterType}
                      setSelectedRecruiterType={setSelectedRecruiterType}
                      setFormData={setFormData}
                    />
                  )}
 
                  {selectedUserType === 'candidate' && (
                    <CandidateForm
                      formData={formData}
                      handleChange={handleChange}
                      handleSubmit={handleSubmit}
                    />
                  )}
 
                  {selectedUserType === 'distributor' && (
                    <DistributorForm
                      formData={formData}
                      handleChange={handleChange}
                      handleSubmit={handleSubmit}
                      setFormData={setFormData}
                    />
                  )}
                </motion.div>
              </div>
            </div>
          )}
        </div>

        <section className="py-16 px-4 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #042C53 0%, #06335E 6%, #083A69 10%, #0B4175 20%, #0E4881 30%, #12508D 40%, #155799 50%, #185FA5 60%, #155799 70%, #12508D 80%, #0E4881 90%, #0B4175 95%, #083A69 98%, #06335E 100%)' }}>
          <div className="absolute inset-0">
            <motion.div className="absolute inset-0 opacity-30" style={{ background: 'radial-gradient(circle at 50% 50%, #0D47FF 0%, transparent 70%)' }} animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 8, repeat: Infinity }} />
          </div>
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8">
              <motion.div className="inline-block" animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0D47FF] to-[#31D6FF] flex items-center justify-center shadow-2xl mx-auto mb-8"><Zap className="w-10 h-10 text-white" /></div>
              </motion.div>
              <h2 className="text-5xl font-bold text-white leading-normal font-inter uppercase">Connect With GrabJobZ Today</h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-inter">Our team will connect with you to understand your hiring, recruitment, career, or partnership requirements and help you scale faster with smart AI-powered solutions.</p>
              <div className="flex flex-wrap gap-6 justify-center pt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-3 bg-gradient-to-r from-[#0D47FF] to-[#1E90FF] text-white rounded-2xl font-medium shadow-2xl shadow-[#0D47FF]/40 hover:shadow-3xl hover:shadow-[#0D47FF]/60 transition-all duration-300 flex items-center gap-3 text-lg font-inter"
                  onClick={() => {
                    document.getElementById('user-type-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Submit Details
                  <ChevronRight className="w-6 h-6" />
                </motion.button>
 
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-3 bg-white/80 backdrop-blur-xl border-2 border-[#0D47FF]/30 text-[#0D47FF] rounded-2xl font-medium hover:bg-white transition-all duration-300 flex items-center gap-3 text-lg font-inter"
                  onClick={() => {
                    document.getElementById('user-type-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Calendar className="w-6 h-6" />
                  Schedule Demo
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-6"
          >
            <div
              className="absolute inset-0 bg-[#042C53]/40 backdrop-blur-sm transition-opacity"
              onClick={() => setSubmitted(false)}
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-md rounded-[32px] p-12 shadow-[0_30px_100px_rgba(0,0,0,0.15)] flex flex-col items-center text-center"
            >
              <div className="mb-10">
                <img src="/Grab job Final Logo.png" alt="GrabJobZ Logo" className="h-10 object-contain" />
              </div>
              <div className="mb-8 relative">
                <div className="w-32 h-32 bg-[#FFD96A] rounded-full flex items-center justify-center relative overflow-hidden shadow-inner">
                  <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-black rounded-full" />
                  <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-black rounded-full" />
                  <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-14 h-7 border-b-4 border-black rounded-full" />
                </div>
              </div>
              <h2 className="text-2xl font-semibold text-[#1E3A5F] leading-tight mb-8 font-inter">
                Thank you For choosing us <br /> We'll get back to you as soon as possible.
              </h2>
              <button
                onClick={() => setSubmitted(false)}
                className="px-8 py-3 bg-[#1877F2] hover:bg-[#1565C0] text-white rounded-xl font-semibold transition-all active:scale-95 shadow-lg shadow-blue-200 font-inter"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
