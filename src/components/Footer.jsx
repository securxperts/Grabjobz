import React from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaLinkedinIn, FaGithub, FaEnvelope, FaFacebook, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full bg-white pt-10 pb-6 border-t border-gray-100 relative z-20" style={{ fontFamily: "'Outfit', 'Inter', sans-serif" }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 mb-8">

          {/* Brand & Tagline - Column 1-3 */}
          <div className="lg:col-span-3 ">
            <Link to="/" className="flex items-center mb-2">
              <img
                src="/Grab job Final Logo.png"
                alt="GrabJobZ Logo"
                className="h-[52px] w-auto object-contain"
              />
            </Link>
            <p className="text-[13px] text-[#4A5565]  ">
              AI-powered recruitment platform connecting<br />
              talent with opportunity instantly.
            </p>
          </div>

          {/* Product Links - Column 4-5 */}
          <div className="lg:col-span-2">
            <h4 className="text-[17px] font-semibold text-[#1E3A5F] mb-5">Product</h4>
            <ul className="space-y-3">
              <li><Link to="/candidate" className="text-[13px] text-gray-500 hover:text-[#1877F2] transition-colors">For Candidates</Link></li>
              <li><Link to="/recruiter" className="text-[13px] text-gray-500 hover:text-[#1877F2] transition-colors">For Recruiters</Link></li>
            </ul>
          </div>

          {/* Company & Contact Group - Column 6-9 */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row gap-8 lg:gap-4">
            {/* Company Links */}
            <div className="flex-1 min-w-[140px]">
              <h4 className="text-[17px] font-semibold text-[#1E3A5F] mb-5">Company</h4>
              <ul className="space-y-3">
                <li><Link to="/about" className="text-[13px] text-gray-500 hover:text-[#1877F2] transition-colors">About</Link></li>
                <li><Link to="/contact" className="text-[13px] text-gray-500 hover:text-[#1877F2] transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Contact Details */}
            <div className="flex-1 min-w-[180px]">
              <h4 className="text-[17px] font-semibold text-[#1E3A5F] mb-5">Contact</h4>
              <ul className="space-y-3">
                <li><a href="mailto:info@grabjobz.com" className="text-[13px] text-gray-500 hover:text-[#1877F2] transition-colors">Info@grabjobz.com</a></li>
                <li><a href="tel:+91-7993256679" className="text-[13px] text-gray-500 hover:text-[#1877F2] transition-colors">+91 7993256679</a></li>
              </ul>
            </div>
          </div>

          {/* Address Column - Column 10-12 */}
          <div className="lg:col-span-3">
            <h4 className="text-[17px] font-semibold text-[#1E3A5F] mb-5">Address</h4>
            <p className="text-[13px] text-[#4A5565] leading-[23px] ">
              3rd Floor, PR One Towers, Plot No 59, DLF Rd, near Radisson Hotel, Jayabheri Enclave, Gachibowli, Hyderabad, Telangana 500032
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#E5E7EB] flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-[13px] text-[#4A5565] order-2 lg:order-1">
            © 2026 Grabjobz. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 order-1 lg:order-2">
            <Link to="/privacy" className="text-[13px] text-[#4A5565] hover:text-[#1877F2] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-[13px] text-[#4A5565] hover:text-[#1877F2] transition-colors">Terms of Service</Link>
            <Link to="/cookie-policy" className="text-[13px] text-[#4A5565] hover:text-[#1877F2] transition-colors">Cookie Policy</Link>
          </div>

          <div className="flex items-center gap-4 order-3">
            <a
              href="https://www.facebook.com/profile.php?id=61589153360584"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#1877F2] text-white transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-[#1877F2]/30"
            >
              <FaFacebook size={22} />
            </a>
            <a
              href="https://www.instagram.com/grabjobz_official/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-[#E4405F]/30"
              style={{ background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)' }}
            >
              <FaInstagram size={22} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
