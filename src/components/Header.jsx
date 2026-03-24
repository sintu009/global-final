import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Briefcase, LayoutGrid, Headset, Globe, Lightbulb, Code, PiggyBank, BarChart2, Sun, Moon, Hammer, HammerIcon } from 'lucide-react';
import { BsHammer } from 'react-icons/bs';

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
  { name: 'RENOVA CONNECT', url: 'https://renovaconnect.theglobalassist.com/' },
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
    // { name: 'VIDEO EDITING', path: '/video-editing' },
    { name: 'GA CREATIVE LABS', url: 'https://gacreative.theglobalassist.com/' }
  ],
  'Software & App Development': [
    { name: 'WEBSITE & APP DEVELOPMENT', path: '/services/website-app-development' },
    { name: 'CUSTOMIZED CRM SOFTWARE', path: '/services/customized-crm-software' },
  ],
  'Finance & Accounting': [
    { name: 'ACCOUNTING & BOOKKEEPING', path: '/services/accounting-bookkeeping' },
  ],
  'Renovation': [
    { name: 'RENOVA CONNECT', url: 'https://renovaconnect.theglobalassist.com/' }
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
  'Renovation': <Hammer />,
};

export default function Header({ isDark, setIsDark }) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false); // desktop
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false); // mobile
  const location = useLocation();
  const currentPath = location.pathname;
  const dropdownRef = useRef(null);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Spectra Planners', path: '/spectra-planners' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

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
    <header className={`${isDark ? 'bg-gray-900' : 'bg-white'} shadow-sm sticky top-0 z-50 transition-colors`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/">
            <img
              src="/assets/logo.png"
              alt="Global Assist Logo"
              className="h-12 md:h-14 w-auto"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className={`hidden md:flex space-x-6 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`} aria-label="Main navigation">
          {navLinks.map(({ name, path }) =>
            name === 'FAQ' ? (
              <Link
                key={name}
                to={path}
                className={`font-medium transition hover:text-purple-400 ${currentPath === path ? 'text-purple-500' : ''}`}
              >
                {name}
              </Link>
            ) : name === 'Services' ? (
              <div
                className="relative"
                key={name}
                ref={dropdownRef}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  to="/services"
                  className={`font-medium transition hover:text-purple-400 flex items-center gap-1 ${(serviceDropdown.some(s => currentPath.startsWith(s.path)) || currentPath.startsWith('/services')) ? 'text-purple-500' : ''}`}
                  onClick={() => setServicesOpen(false)}
                >
                  Services
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>
                {servicesOpen && (
                  <div className={`absolute left-1/2 -translate-x-1/2 p-8 w-[900px] max-w-7xl ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-2xl shadow-xl z-50`}>
                    <div className="grid grid-cols-4 gap-x-8 gap-y-6">
                      {Object.entries(servicesByCategory).map(([category, services]) => (
                        <div key={category} className={`p-4 transition ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} rounded-lg`}>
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
                                    className={`block ${isDark ? 'text-gray-400 hover:text-purple-400' : 'text-gray-600 hover:text-purple-700'} transition font-normal`}
                                    onClick={() => setServicesOpen(false)}
                                  >
                                    {service.name}
                                  </a>
                                ) : (
                                  <Link
                                    to={service.path}
                                    className={`block ${isDark ? 'text-gray-400 hover:text-purple-400' : 'text-gray-600 hover:text-purple-700'} transition font-normal`}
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
              </div>
            ) : (
              <Link
                key={name}
                to={path}
                className={`font-medium transition hover:text-purple-400 ${currentPath === path ? 'text-purple-500' : ''}`}
              >
                {name}
              </Link>
            )
          )}
        </nav>

        {/* CTA Buttons - Desktop */}
        <div className="hidden md:flex gap-3 items-center">
          <button
            onClick={() => setIsDark(!isDark)}
            className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-gray-700" />
            )}
          </button>
          <a
            href="https://heyzine.com/flip-book/49ed8d081d.html"
            target="_blank"
            rel="noopener noreferrer"
            className={`px-5 py-2 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 border-gray-600 hover:border-purple-400 hover:text-purple-400' : 'text-gray-700 border-gray-300 hover:border-purple-500 hover:text-purple-600'} border transition-colors`}
          >
            Flip Book
          </a>
          <a
            href="https://calendly.com/mina-36"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-lg text-sm font-medium bg-purple-600 text-white hover:bg-purple-700 transition-colors"
          >
            Book a Call
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`${isDark ? 'text-gray-300' : 'text-gray-700'} focus:outline-none`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className={`md:hidden px-6 pb-4 space-y-3 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          {navLinks.map(({ name, path }) =>
            name === 'FAQ' ? (
              <Link
                key={name}
                to={path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block transition hover:text-purple-600 ${currentPath === path ? 'text-purple-600 font-medium' : ''}`}
              >
                {name}
              </Link>
            ) : name === 'Services' ? (
              <div className="relative" key={name}>
                <div className="flex items-center justify-between w-full">
                  <Link
                    to="/services"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setMobileServicesOpen(false);
                      window.scrollTo(0, 0);
                    }}
                    className={`w-full text-left font-medium transition hover:text-purple-400 ${(serviceDropdown.some(s => currentPath.startsWith(s.path)) || currentPath.startsWith('/services')) ? 'text-purple-500' : ''}`}
                  >
                    Services
                  </Link>
                  <button
                    className={`ml-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    type="button"
                    aria-expanded={mobileServicesOpen}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
                {mobileServicesOpen && (
                  <div className={`w-full ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded shadow-lg z-50 mt-1`}>
                    {serviceDropdown.map((service) => (
                      <button
                        key={service.name}
                        className={`block w-full text-left px-4 py-2 ${isDark ? 'text-gray-300 hover:bg-gray-700 hover:text-purple-400' : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'} transition`}
                        onClick={() => {
                          setMobileServicesOpen(false);
                          setMobileMenuOpen(false);
                          window.scrollTo(0, 0);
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
              </div>
            ) : (
              <Link
                key={name}
                to={path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block transition hover:text-purple-600 ${currentPath === path ? 'text-purple-600 font-medium' : ''}`}
              >
                {name}
              </Link>
            )
          )}

          {/* CTA Buttons - Mobile */}
          <div className="flex flex-col gap-3 pt-2">
            <button
              onClick={() => setIsDark(!isDark)}
              className={`w-full py-2.5 rounded-lg ${isDark ? 'bg-gray-800 hover:bg-gray-700 text-gray-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'} font-medium flex items-center justify-center gap-2 transition-colors`}
            >
              {isDark ? (
                <><Sun className="w-5 h-5 text-yellow-400" /> Light Mode</>
              ) : (
                <><Moon className="w-5 h-5" /> Dark Mode</>
              )}
            </button>
            <a
              href="https://heyzine.com/flip-book/49ed8d081d.html"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full text-center px-5 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 border-gray-600 hover:border-purple-400' : 'text-gray-700 border-gray-300 hover:border-purple-500'} border transition-colors`}
            >
              Flip Book
            </a>
            <a
              href="https://calendly.com/mina-36"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-5 py-2.5 rounded-lg text-sm font-medium bg-purple-600 text-white hover:bg-purple-700 transition-colors"
            >
              Book a Call
            </a>
          </div>
        </div>
      )}
    </header>
  );
}