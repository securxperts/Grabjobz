import { API_BASE_URL } from '../../utils/constant';

export const submitFreelancerForm = async (formData) => {
  const payload = {
    full_name: formData.fullName,
    phone_number: formData.phone,
    professional_email: formData.email,
    preferred_contact_date: formData.availabilityDate,
    alternate_contact_number: formData.alternatePhone || '',
    heard_about_us: formData.heardAbout,
    requirement_message: formData.message,
  };

  return await fetch(`${API_BASE_URL}/forms/freelancer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
};

export const submitCompanyForm = async (formData) => {
  const payload = {
    company_name: formData.companyName,
    recruiter_name: formData.recruiterName,
    designation: formData.designation,
    poc_name: formData.pocName,
    company_size: formData.companySize,
    industry_type: formData.industryType,
    location: formData.location,
    phone_number: formData.phone,
    official_email: formData.officialEmail,
    personal_email: formData.personalEmail || '',
    company_website: formData.companyWebsite || '',
    available_date: formData.availabilityDate,
    preferred_time_slot: formData.timeSlot,
    hiring_requirement: formData.hiringRequirement || '',
    additional_notes: formData.additionalNotes || '',
  };

  return await fetch(`${API_BASE_URL}/forms/company`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
};

export const submitDistributorForm = async (formData) => {
  const payload = {
    full_name: formData.fullName,
    contact_number: formData.phone,
    alternate_contact_number: formData.alternatePhone || '',
    email: formData.email,
    current_location: formData.location,
    distribution_interest_location: formData.interestLocation,
    plan_selection: formData.planOpting,
    preferred_language: formData.preferredLanguage,
    heard_about_us: formData.heardAbout,
    preferred_contact_time: formData.timeSlot,
  };

  return await fetch(`${API_BASE_URL}/forms/distributor`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
};

export const submitCandidateForm = async (formData) => {
  const payload = {
    full_name: formData.fullName,
    professional_email: formData.email,
    phone_number: formData.phone,
    skills: formData.expertise,
    years_of_experience: formData.experience,
    current_location: formData.location,
    portfolio_link: formData.portfolioUrl || '',
    heard_about_us: formData.heardAbout,
  };

  return await fetch(`${API_BASE_URL}/forms/candidate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
};
