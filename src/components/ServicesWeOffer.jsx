import React, { useState, useEffect } from 'react';
// Image imports
import accounting from "../assets/accounting.png";
import administrative from "../assets/administrative.png";
import business from "../assets/business development.png";
import call from "../assets/call center support.png";
import CRM from "../assets/CRM.png";
import digitalmarketing from "../assets/digital marketing.png";
import lead from "../assets/lead generation.png";
import medical from "../assets/medical virtual assistant.png";
import social from "../assets/social media management.png";
import video from "../assets/video editing.png";
import website from "../assets/website and app development.png";
import renova from "../assets/renova.jpeg";

const services = [
  { title: "ADMINISTRATIVE", sub: "Delegate Smart. Work Less. Achieve More.", desc: "Reliable Virtual Assistants for daily admin, scheduling, email handling, and more.", buttonText: "Explore More", path: "/services/administrative-executive", image: administrative },
  { title: "MEDICAL VIRTUAL ASSISTANCE", sub: "Virtual Medical Assistants You Can Rely On", desc: "HIPAA-compliant support for appointment scheduling, patient communication, billing, and admin tasks.", buttonText: "Talk to Our Team", path: "/services/medical-virtual-assistance", image: medical },
  { title: "VIDEO EDITING", sub: "Professional Video Editing for Your Brand", desc: "From YouTube content to corporate reels — edited for quality, speed, and impact.", buttonText: "Get Your Video Edited", path: "/services/video-editing", image: video },
  { title: "ACCOUNTING & BOOKKEEPING", sub: "Accurate Accounting Support for Stress-Free Finances", desc: "Virtual bookkeeping, invoicing, and monthly reports — all handled by experts.", buttonText: "Explore More", path: "/services/accounting-bookkeeping", image: accounting },
  { title: "SOCIAL MEDIA MANAGEMENT", sub: "Engage and Grow Your Audience on Every Platform", desc: "Content creation, ad campaigns, and performance tracking across Instagram, Facebook, and LinkedIn.", buttonText: "Explore More", path: "/services/social-media-management", image: social },
  { title: "LEADS GENERATION", sub: "Targeted Leads That Fuel Your Sales Pipeline", desc: "B2B & B2C lead generation using email outreach, data scraping, and CRM integration.", buttonText: "Book a Free Strategy Call", path: "/services/leads-generation", image: lead },
  { title: "DIGITAL MARKETING", sub: "Digital Marketing that Delivers Real Results", desc: "SEO, content, PPC, and more — data-driven strategies tailored to your business.", buttonText: "Explore More", path: "/services/digital-marketing", image: digitalmarketing },
  { title: "WEBSITE & APP DEVELOPMENT", sub: "Professional Websites that Convert Visitors into Clients", desc: "Modern, responsive, and fast-loading websites built for your business goals.", buttonText: "Explore More", path: "/services/website-app-development", image: website },
  { title: "CUSTOMIZED CRM SOFTWARE", sub: "CRM Solutions Customized for Your Business Workflow", desc: "Manage leads, sales, and customer interactions with a CRM tailored to your exact needs.", buttonText: "Build My CRM", path: "/services/customized-crm-software", image: CRM },
  { title: "BUSINESS DEVELOPMENT", sub: "Smart Business Development Support That Drives Growth", desc: "We research markets, build strategies, and help you connect with key decision-makers.", buttonText: "Grow My Business", path: "/services/business-development", image: business },
  { title: "CALL CENTER SUPPORT", sub: "24/7 Call Center Support That Builds Customer Trust", desc: "Inbound and outbound support services for customer care, lead follow-ups, and technical help.", buttonText: "Outsource Your Calls", path: "/services/call-center-support", image: call },
  { title: "Renovation", sub: "Professional Renovation Services", desc: "Expert renovation solutions tailored to transform your space.", buttonText: "Explore More", path: "https://renovaconnect.theglobalassist.com/", image: renova },
];

export default function StackedCardSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  // 🌀 Auto-scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handlePrevious = () => {

    setActiveIndex((prev) => (prev - 1 + services.length) % services.length);

  };



  const handleNext = () => {

    setActiveIndex((prev) => (prev + 1) % services.length);

  };

  const getCardStyle = (index) => {
    const diff = index - activeIndex;

    const transitions = {
      transition: 'all 1s ease-in-out', // 👈 Smooth 1-second animation
      WebkitTransition: 'all 1s ease-in-out',
    };

    if (diff === 0) return { transform: 'translateX(0) scale(1)', zIndex: 30, opacity: 1, ...transitions };
    if (diff === -1) return { transform: 'translateX(calc(-35% - 8px)) scale(0.88)', zIndex: 25, opacity: 0.75, ...transitions };
    if (diff === 1) return { transform: 'translateX(calc(35% + 8px)) scale(0.88)', zIndex: 25, opacity: 0.75, ...transitions };
    if (diff === -2) return { transform: 'translateX(calc(-70% - 16px)) scale(0.75)', zIndex: 20, opacity: 0.5, ...transitions };
    if (diff === 2) return { transform: 'translateX(calc(70% + 16px)) scale(0.75)', zIndex: 20, opacity: 0.5, ...transitions };
    if (diff < -2) return { transform: 'translateX(calc(-100% - 30px)) scale(0.6)', zIndex: 10, opacity: 0, pointerEvents: 'none', ...transitions };
    return { transform: 'translateX(calc(100% + 30px)) scale(0.6)', zIndex: 10, opacity: 0, pointerEvents: 'none', ...transitions };
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-6 sm:mb-10 md:mb-12 px-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3">
            The Services We Offer
          </h1>
          <p className="text-gray-300 text-xs sm:text-sm md:text-base">
            Navigate through our comprehensive solutions
          </p>
        </div>

        {/* Cards Container */}
        <div className="relative h-[380px] sm:h-[420px] md:h-[480px] flex items-center justify-center mb-6">
          {/* Previous Button */}

          <button

            onClick={handlePrevious}

            className="absolute left-0 sm:left-4 md:left-8 z-40 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-2 sm:p-3 md:p-4 rounded-full transition-all duration-300 hover:scale-110 group"

            aria-label="Previous slide"

          >

            <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">

              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />

            </svg>

          </button>

          <div className="relative w-full max-w-xs sm:max-w-md lg:max-w-2xl h-full">
            {services.map((service, index) => {
              const style = getCardStyle(index);
              const isActive = index === activeIndex;

              return (
                <div
                  key={index}
                  className="absolute inset-0 transition-all ease-out will-change-transform"
                  style={style}
                  onClick={() => !isActive && setActiveIndex(index)}
                >
                  <div
                    className={`bg-[#0A0D17] border border-white/10 rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-5 md:p-6 h-full flex flex-col justify-between ${!isActive ? 'cursor-pointer hover:border-white/20' : 'ring-2 sm:ring-4 ring-purple-500'
                      }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                      <div className="flex-1">
                        <h2 className="text-base sm:text-lg md:text-2xl font-bold bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent mb-1 sm:mb-2">
                          {service.title}
                        </h2>
                        <p className="text-xs sm:text-sm md:text-base font-semibold text-gray-200 mb-1 sm:mb-2">
                          {service.sub}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed hidden sm:block">
                          {service.desc}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <a
                          href={service.path}
                          className="bg-[#2a2a3c] text-white text-xs sm:text-sm md:text-base px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full hover:bg-[#3a3a50] transition-all inline-flex items-center gap-1"
                        >
                          {service.buttonText}
                          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                    </div>
                    <div className="relative w-full h-40 sm:h-48 md:h-56 mt-3 sm:mt-4 md:mt-5 flex items-center justify-center overflow-hidden rounded-lg">
                      <img src={service.image} alt={service.title} className="w-full h-full object-contain" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Next Button */}

          <button

            onClick={handleNext}

            className="absolute right-0 sm:right-4 md:right-8 z-40 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-2 sm:p-3 md:p-4 rounded-full transition-all duration-300 hover:scale-110 group"

            aria-label="Next slide"

          >

            <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">

              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />

            </svg>

          </button>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {services.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all ${index === activeIndex ? 'w-8 bg-gradient-to-r from-purple-500 to-cyan-500' : 'w-2.5 bg-white/30'
                }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}