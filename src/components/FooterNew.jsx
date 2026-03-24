import React, { useState, useRef, useEffect } from "react";
import footerbg from "../assets/footerbg.jpg";
import { Facebook, Instagram, Linkedin, MapPin, Briefcase, LayoutGrid, Headset, BarChart2, Lightbulb, Code, PiggyBank } from "lucide-react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { SiZoom } from "react-icons/si";
import PartneredIWB from "../assets/Partnered_with_IWB.jpeg";
import ReactCountryFlag from "react-country-flag";


const serviceDropdown = [
  { name: 'ADMINISTRATIVE EXECUTIVE SUPPPORT', path: '/services/administrative-executive' },
  { name: 'MEDICAL VIRTUAL ASSISTANCE', path: '/services/medical-virtual-assistance' },
  { name: 'GA CREATIVE LABS', url: 'https://gacreative.theglobalassist.com/' },
  { name: 'ACCOUNTING & BOOKKEEPING', path: '/services/accounting-bookkeeping' },
  { name: 'SOCIAL MEDIA MANAGEMENT', path: '/services/social-media-management' },
  { name: 'LEADS GENERATION', path: '/services/leads-generation' },
  { name: 'DIGITAL MARKETING', path: '/services/digital-marketing' },
  { name: 'WEBSITE & APP DEVELOPMENT', path: '/services/website-app-development' },
  { name: 'CUSTOMIZED CRM SOFTWARE', path: '/services/customized-crm-software' },
  { name: 'BUSINESS DEVELOPMENT', path: '/services/business-development' },
  { name: 'CALL CENTER SUPPORT', path: '/services/call-center-support' },
];

const servicesByCategory = {
  'Administrative Tasks': [
    { name: 'ADMINISTRATIVE EXECUTIVE SUPPPORT', path: '/services/administrative-executive' },
    { name: 'MEDICAL VIRTUAL ASSISTANCE', path: '/services/medical-virtual-assistance' },
  ],
  'Digital Marketing Services': [
    { name: 'SOCIAL MEDIA MANAGEMENT', path: '/services/social-media-management' },
    { name: 'LEADS GENERATION', path: '/services/leads-generation' },
    { name: 'DIGITAL MARKETING', path: '/services/digital-marketing' },
  ],
  'Customer Support & Experience': [
    { name: 'CALL CENTER SUPPORT', path: '/services/call-center-support' },
  ],
  'Business Growth & Strategy': [
    { name: 'BUSINESS DEVELOPMENT', path: '/services/business-development' },
  ],
  'GA Creatives Labs': [
    { name: 'GA CREATIVE LABS', url: 'https://gacreative.theglobalassist.com/' }
  ],
  'Software & App Development': [
    { name: 'WEBSITE & APP DEVELOPMENT', path: '/services/website-app-development' },
    { name: 'CUSTOMIZED CRM SOFTWARE', path: '/services/customized-crm-software' },
  ],
  'Finance & Accounting': [
    { name: 'ACCOUNTING & BOOKKEEPING', path: '/services/accounting-bookkeeping' },
  ],
};

const categoryIcons = {
  'Administrative Tasks': <Briefcase />,
  'Digital Marketing Services': <LayoutGrid />,
  'Customer Support & Experience': <Headset />,
  'Business Growth & Strategy': <BarChart2 />,
  'GA Creatives Labs': <Lightbulb />,
  'Software & App Development': <Code />,
  'Finance & Accounting': <PiggyBank />,
};


const fadeInVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const FooterNew = () => {
  const navigate = useNavigate();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <footer className="w-full bg-[#10182B] text-white">
      {/* Background Image */}
      <div className="w-full">
        <img
          src={footerbg}
          alt="Footer Visual"
          className="w-full object-cover"
        />
      </div>

      {/* Content Section */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 px-6 lg:px-16 py-16 text-center lg:text-left">
        {/* Left Text */}
        <motion.h1
          variants={fadeInVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          className="text-5xl md:text-8xl font-bold leading-snug"
        >
          <span className="gradient-shine">Strategy,</span>
          <br />
          <span className="gradient-shine">Structure,</span>
          <br />
          <span className="gradient-shine">Support.</span>
        </motion.h1>

        {/* Right Text */}
        <motion.div
          variants={fadeInVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          className="max-w-xl w-full"
        >
          <h2 className="text-2xl md:text-5xl mb-5">
            Let&apos;s Build Something Great Together!
          </h2>
          <p className="text-gray-300 mb-6">
            Our pros are primed, vetted & ready to rocket-fuel every role and
            function of your organization.
          </p>

          {/* Divider line */}
          <hr className="border-gray-600 mb-6" />

          {/* Schedule meeting section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left Column - Schedule a meet */}
            <div className="md:border-r md:border-white">
              <p className="mb-4 text-lg font-medium">Schedule a meet with us.</p>
              <div className="flex justify-center lg:justify-start gap-6 text-5xl">
                {/* Google Calendar */}
                <a
                  href="https://calendar.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-110 transition-transform duration-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-12 h-12"
                  >
                    <path fill="#34A853" d="M12 22a2 2 0 0 1-2-2v-8h4v8a2 2 0 0 1-2 2z" />
                    <path fill="#4285F4" d="M12 2H4a2 2 0 0 0-2 2v8h10z" />
                    <path fill="#EA4335" d="M12 2h8a2 2 0 0 1 2 2v8h-10z" />
                    <path fill="#FBBC05" d="M12 22h8a2 2 0 0 0 2-2v-8h-10z" />
                    <text
                      x="12"
                      y="14"
                      fontSize="8"
                      fill="white"
                      textAnchor="middle"
                      alignmentBaseline="middle"
                      fontWeight="bold"
                    >
                      31
                    </text>
                  </svg>
                </a>

                {/* Calendly */}
                <a
                  href="https://calendly.com/mina-36"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-110 transition-transform duration-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 256 256"
                    className="w-12 h-12"
                  >
                    <rect width="256" height="256" rx="60" fill="#0069FF" />
                    <path
                      fill="#FFF"
                      d="M172 188a64 64 0 1 1 0-120l-14 22a40 40 0 1 0 0 76z"
                    />
                  </svg>
                </a>

                {/* Zoom */}
                <a
                  href="https://us05web.zoom.us/j/5587388488?pwd=akhtUWh4VEdDaHJpZGhtQm9OYkdIUT09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-110 transition-transform duration-300"
                >
                  <SiZoom className="text-[#2D8CFF] w-12 h-12" />
                </a>
              </div>

              <div className="mt-8 flex items-start gap-3 justify-center lg:justify-start">
                <MapPin className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-1" />
                <p className="text-base md:text-lg text-gray-200">
                  5165 Queen Mary Rd – GR-2Unit #101 Montreal, QC H3W 1X7,{" "}
                  <span className="inline-flex items-center gap-1">
                    Canada
                    <ReactCountryFlag
                      svg
                      countryCode="CA"
                      style={{
                        width: "1.25em",
                        height: "0.9em",
                        marginLeft: "2px",
                      }}
                      title="Canada"
                    />
                  </span>
                </p>

              </div>
            </div>



            {/* Right Column - Partnered with IWB */}
            <div className="text-center lg:text-left">
              <p className="mb-4 text-lg font-medium">Founding member of IWB</p>
              <div className="flex gap-4 items-center justify-center lg:justify-start">
                <a
                  href="https://immigrantwomeninbusiness.com/founding-members/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:scale-105 transition-transform duration-300"
                >
                  <img
                    src={PartneredIWB}
                    alt="Partnered with IWB"
                    className="h-[40px] w-auto rounded-md border border-gray-200"
                  />
                </a>
                <a
                  href="https://gacreative.theglobalassist.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:scale-105 transition-transform duration-300"
                >
                  <img
                    src="https://gacreative.theglobalassist.com/assets/women.jpeg"
                    alt="Women in Business"
                    className="h-[60px] w-auto rounded-md border border-gray-200"
                  />
                </a>
              </div>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Footer Nav */}
      <div className="flex flex-col items-center justify-center py-8 bg-[#10182B]">
        {/* Logo */}
        <img
          src="/assets/logo.png"
          alt="Global Assist Logo"
          className="h-18 mb-8"
        />

        {/* Nav Links */}
        <nav>
          <ul className="flex flex-wrap justify-center gap-8 text-base font-medium mb-6">
            <li>
              <Link to="/" className="hover:text-cyan-400">
                Home
              </Link>
            </li>
            <li
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <div className="flex items-center gap-1 cursor-pointer hover:text-cyan-400 transition">
                <Link
                  to="/services"
                  onClick={() => setServicesOpen(false)}
                  className="hover:text-cyan-400"
                >
                  Services
                </Link>
                {/* Arrow for mobile */}
                <button
                  className="md:hidden text-white"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  type="button"
                  aria-expanded={mobileServicesOpen}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              {/* Desktop Dropdown */}
              {servicesOpen && (
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 p-8 w-[900px] max-w-7xl bg-white border border-gray-200 rounded-2xl shadow-xl z-50 text-gray-600 bottom-full mb-2">
                  <div className="grid grid-cols-4 gap-x-8 gap-y-6">
                    {Object.entries(servicesByCategory).map(([category, services]) => (
                      <div key={category} className="p-4 transition hover:bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-2 text-purple-700 mb-2">
                          {categoryIcons[category]}
                          <h3 className="font-semibold text-sm">{category}</h3>
                        </div>
                        <ul className="space-y-1">
                          {services.map((service) => (
                            <li key={service.name}>
                              {service.url ? (
                                <a
                                  href={service.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block text-gray-600 hover:text-purple-700 transition font-normal"
                                  onClick={() => setServicesOpen(false)}
                                >
                                  {service.name}
                                </a>
                              ) : (
                                <Link
                                  to={service.path}
                                  className="block text-gray-600 hover:text-purple-700 transition font-normal"
                                  onClick={() => setServicesOpen(false)}
                                >
                                  {service.name}
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Mobile Dropdown */}
              {mobileServicesOpen && (
                <div className="md:hidden absolute left-0 mb-2 w-48 bg-white border border-gray-200 rounded shadow-lg z-50 py-2 bottom-full">
                  {serviceDropdown.map((service) => (
                    <button
                      key={service.name}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition text-sm"
                      onClick={() => {
                        setMobileServicesOpen(false);
                        if (service.url) {
                          window.open(service.url, '_blank');
                        } else {
                          navigate(service.path);
                        }
                      }}
                      type="button"
                    >
                      {service.name}
                    </button>
                  ))}
                </div>
              )}
            </li>
            <li>
              <Link to="/about" className="hover:text-cyan-400">
                About
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-cyan-400">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-cyan-400">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/case-studies" className="hover:text-cyan-400">
                Case Studies
              </Link>
            </li>
            <li>
              <a href="/terms-conditions" className="hover:text-cyan-400">
                Terms &amp; Conditions
              </a>
            </li>
          </ul>
        </nav>

        {/* Social Icons */}
        <div className="flex gap-6">
          <a
            href="https://www.facebook.com/GlobalAssist123"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Facebook className="w-10 h-10 text-[#1877F2] hover:scale-110 transition-transform duration-300" />
          </a>
          <a
            href="https://www.instagram.com/theglobalassist/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram className="w-10 h-10 text-[#E4405F] hover:scale-110 transition-transform duration-300" />
          </a>
          <a
            href="https://www.linkedin.com/company/theglobalassist/?viewAsMember=true"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="w-10 h-10 text-[#0A66C2] hover:scale-110 transition-transform duration-300" />
          </a>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-white border-t border-gray-200 shadow-sm py-6 text-black">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-sm">
          {/* Left - slogan */}
          <div className="mb-2 md:mb-0">
            <span className="text-cyan-500 font-semibold">Real People</span>,{" "}
            <span className="text-pink-600 font-semibold">Real Help</span>,{" "}
            <span className="text-cyan-500 font-semibold">Real Fast</span>
          </div>

          {/* Right - contact info */}
          <div className="flex flex-col md:items-end text-center md:text-right">
            <div className="flex gap-4 justify-center md:justify-end">
              <span className="text-pink-600">📞</span>
              <span>+1 514-700-7280</span>
              <span>866-450-1441</span>
            </div>
            <div className="flex gap-2 items-center justify-center md:justify-end">
              <span className="text-cyan-500">✉</span>
              <a
                href="mailto:info@theglobalassist.com"
                className="hover:underline"
              >
                info@theglobalassist.com
              </a>
            </div>
          </div>
        </div>

        {/* Copyright - separate for mobile & desktop */}
        <div className="mt-4 text-center block md:hidden">
          © 2025 <span className="font-semibold">Global Assist®</span>. All Rights Reserved.
        </div>
        <div className="hidden md:block text-center -mt-8">
          © 2025 <span className="font-semibold">Global Assist®</span>. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default FooterNew;
