import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Header from "../components/Header";
import HelloSection from "../components/HelloSection";
import crmbg1 from "../assets/crmbg1.png";
import crmbg2 from "../assets/crmbg2.png";
import crmhero from "../assets/crmhero.png";
import crm1 from "../assets/crm1.png";
import crm2 from "../assets/crm2.png";
import crm3 from "../assets/crm3.png";
import crm4 from "../assets/crm4.png";
import GetInTouch from "../components/GetInTouch";
import project1 from "../assets/CRMproject1.png";
import project2 from "../assets/CRMproject2.png";

// Imports for the new section's images
import media1 from '../assets/media1.png';
import media2 from '../assets/media2.png';
import media3 from '../assets/media3.png';
import media4 from '../assets/media4.png';
import media5 from '../assets/media5.png';
import media6 from '../assets/media6.png';
import media7 from '../assets/media7.png';
import media8 from '../assets/media8.png';
import media9 from '../assets/media9.png';

import rum1 from '../assets/rum1.jpg';
import rum2 from '../assets/rum2.jpg';
import rum3 from '../assets/rum3.jpg';
import rum4 from '../assets/rum4.jpg';
import rum5 from '../assets/rum5.jpg';
import rum6 from '../assets/rum6.jpg';
import servicesFeature from "../assets/servicesFeature.png";

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};
// Animation variant
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

export default function CustomizedCRMSoftware() {
  const [isDark, setIsDark] = useState(false);
  const [activeService, setActiveService] = useState(null);

  const toggleService = (idx) => {
    setActiveService(activeService === idx ? null : idx);
  };

  const services = [
    {
      img: rum1,
      title: "CRM Setup & Implementation",
      desc: (
        <div className="text-left">
          –Requirement Analysis  <br />
          –CRM Selection Consulting – Help choose the right CRM  <br />
          –Custom Implementation
        </div>
      ),
    },
    {
      img: rum2,
      title: "Customization & Integration",
      desc: (
        <div className="text-left">
          –Custom Fields & Pipelines <br />
          –Third-Party Integrations  <br />
          –API Development
        </div>
      ),
    },
    {
      img: rum3,
      title: "Sales & Marketing Alignment",
      desc: (
        <div className="text-left">
          –Lead Capture Forms & Landing Pages  <br />
          –Email Campaign Management  <br />
          –Lead Scoring & Prioritization
        </div>
      ),
    },
    {
      img: rum4,
      title: "Data & Analytics",
      desc: (
        <div className="text-left">
          –Dashboard Creation <br />
          –Reporting & Forecasting  <br />
          –Data Hygiene Services
        </div>
      ),
    },
    {
      img: rum5,
      title: "Customer Support & Service Management",
      desc: (
        <div className="text-left">
          –Ticketing System Setup  <br />
          –Knowledge Base & Self-Service Portal – Integrated support for customers. <br />
          –Customer Feedback Collection – Automated surveys or NPS within CRM.
        </div>
      ),
    },
    {
      img: rum6,
      title: "Training & Adoption",
      desc: (
        <div className="text-left">
          –Team Training – Hands-on sessions  <br />
          –User Documentation  <br />
          –Best Practices Workshops
        </div>
      ),
    },
  ];


  return (
    <>
      <Helmet>
        <title>Virtual Assistant CRM Management Services | Custom CRM Support</title>
        <meta name="description" content="Optimize your workflow with CRM automation virtual assistants. Global Assist Inc offers expert support for custom CRM software management and data organization." />
      </Helmet>
      <style>{`
        body > div > div > header { display: none !important; }
      `}</style>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
        <Header isDark={isDark} setIsDark={setIsDark} showThemeToggle={true} />
      </div>
      <div className={`font-['Roboto'] transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-[#222]'}`}>
        {/* Feature Section */}
        <section className="w-full">
          <img
            src={servicesFeature}
            alt="Services Features"
            className="w-full h-auto"
          />
        </section>

        {/* Glass Morphism Card */}
        <div className="relative -mt-12 sm:-mt-16 md:-mt-24 px-4 sm:px-8 md:px-16">
          <div className={`backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border-2 md:border-[3px] ${isDark ? 'bg-gray-800/30 border-gray-700' : 'bg-white/30 border-white'}`}>
            <div className="max-w-5xl mx-auto">
              <div className="text-white mb-4 md:mb-6">
                <p className="text-xs sm:text-sm font-medium mb-3 md:mb-4"><span className={isDark ? 'text-gray-300' : 'text-black'}>SERVICE /</span>  <span className="text-[#553982]">CUSTOMIZED CRM SOFTWARE</span></p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] bg-clip-text text-transparent"> Maximize Business Potential with
                      Custom CRM</h2>
                  </div>
                  <div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-black'}`}> Experience the power of tailored CRM solutions, designed to propel your business forward. Seamlessly integrate our CRM software into your existing systems, tailored to your unique processes.a</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <button className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] border-2 border-white flex items-center justify-center text-white font-semibold text-xs sm:text-sm hover:opacity-90 transition-all px-2">
                  Talk with our Experts
                </button>
              </div>
            </div>
          </div>
        </div>



        {/* Section Template */}
        {[
          {
            image: "https://www.theglobalassist.com/assets/crm1-CZB_mO5F.png",
            title: "Boosted \n Productivity",
            text: "Empower your team with intuitive tools and automated workflows, maximizing productivity and minimizing manual tasks.",
            reverse: false,
          },
          {
            image: "https://www.theglobalassist.com/assets/crm2-DI7GiiHS.png",
            title: "Seamless \n Integration",
            text:
              "Worried about compatibility with your existing systems? Our CRM software seamlessly integrates with platforms like Salesforce, Microsoft Dynamics, and QuickBooks.",
            reverse: true,
          },
          {
            image: "https://www.theglobalassist.com/assets/crm3-B_iPHlF0.png",
            title: "Customer \n  Satisfaction",
            text:
              "Delight your customers with personalized interactions and data-driven insights, fostering long-term loyalty.",
            reverse: false,
          },
          {
            image: "https://www.theglobalassist.com/assets/crm4-Cm83Fpr1.png",
            title: "Future-Ready \n Solutions",
            text:
              "Scale your operations confidently with our flexible CRM platform, ready to adapt to your evolving needs.",
            reverse: true,
          },
        ].map(({ image, title, text, reverse }, idx) => (
          <div
            key={idx}
            className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-10 md:py-14 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 md:gap-16 items-center"
          >
            {/* Text Section */}
            <motion.div
              className={reverse ? "md:order-2" : "md:order-1"}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
            >
              <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold font-inter mb-3 sm:mb-4 whitespace-pre-line ${isDark ? 'text-blue-400' : 'text-gray-900'}`}>
                {title}
              </h2>
              <p className={`text-sm sm:text-base font-inter ${isDark ? 'text-gray-400' : 'text-[#555]'}`}>{text}</p>
            </motion.div>

            {/* Image Section */}
            <motion.div
              className={reverse ? "md:order-1" : "md:order-2"}
              variants={reverse ? slideInRight : slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
            >
              <img src={image} alt={title} className="w-full rounded-xl" />
            </motion.div>
          </div>
        ))}


        {/* FEATURES SECTION */}
        <section className={`py-12 sm:py-16 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto space-y-12 sm:space-y-16 md:space-y-24 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
          {[
            {
              image: crm1,
              title: "Boosted Productivity",
              text:
                "Empower your team with intuitive tools and automated workflows, maximizing productivity and minimizing manual tasks.",
              reverse: true,
            },
            {
              image: crm2,
              title: "Seamless Integration",
              text:
                "Worried about compatibility with your existing systems? Our CRM software seamlessly integrates with platforms like Salesforce, Microsoft Dynamics, and QuickBooks.",
              reverse: false,
            },
            {
              image: crm3,
              title: "Customer Satisfaction",
              text:
                "Delight your customers with personalized interactions and data-driven insights, fostering long-term loyalty.",
              reverse: true,
            },
            {
              image: crm4,
              title: "Future-Ready Solutions",
              text:
                "Scale your operations confidently with our flexible CRM platform, ready to adapt to your evolving needs.",
              reverse: false,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 sm:gap-8 md:gap-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={fadeUp}
            >
              {/* Text */}
              <div className={`${item.reverse ? "md:order-2" : "md:order-1"}`}>
                <h3 className={`text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 sm:mb-8 md:mb-10 ${isDark ? 'text-gray-200' : 'text-[#0A0D14]'}`}>
                  {item.title}
                </h3>
                <p className={`text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-[#4A4A4A]'}`}>{item.text}</p>
              </div>

              {/* Image */}
              <div className={`${item.reverse ? "md:order-1" : "md:order-2"}`}>
                <img src={item.image} alt={item.title} className="rounded-xl w-full" />
              </div>
            </motion.div>
          ))}
        </section>

        {/* --- ADDED SECTION START --- */}
        <motion.section
          className={`px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-14 md:py-16 overflow-hidden ${isDark ? 'bg-gray-900' : 'bg-white'}`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          {/* Heading */}
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Creative that connects, converts, and captivates.
              </span>
            </h2>
          </div>

          {/* Intro text */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-52 mb-8 sm:mb-10 md:mb-12">
            <p className={`text-base sm:text-lg font-semibold leading-relaxed ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
              Our Creative Services bring your brand to life through powerful visuals, compelling words, and meaningful storytelling.
            </p>
            <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Whether you need a logo, a campaign, or an animated video—we craft standout content that inspires action and leaves a lasting impression.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                className="flex flex-col items-center text-center h-full"
                variants={fadeUp}
              >
                <div
                  className="relative group rounded-xl overflow-hidden shadow-md cursor-pointer w-full h-48 sm:h-56 md:h-64"
                  onClick={() => toggleService(idx)}
                >
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className={`absolute inset-0 bg-black/70 flex flex-col items-start justify-center text-white p-3 sm:p-4 transition-all duration-500 md:opacity-0 md:transform md:-translate-x-full md:group-hover:opacity-100 md:group-hover:translate-x-0 ${activeService === idx ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'}`}
                  >
                    <p className="text-sm sm:text-base text-left">
                      {service.desc}
                    </p>
                  </div>
                </div>
                <h3 className={`mt-3 sm:mt-4 font-semibold text-base sm:text-lg ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{service.title}</h3>
              </motion.div>
            ))}
          </div>
        </motion.section>
        {/* --- ADDED SECTION END --- */}

        <HelloSection isDark={isDark} />

        <div className="mt-24" />
      </div>
    </>
  );
}
