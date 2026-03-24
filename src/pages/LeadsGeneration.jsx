import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Header from "../components/Header";
import HelloSection from "../components/HelloSection";
import lgHero from "../assets/lghero.jpg";
import lg1 from "../assets/lg1.jpg";
import lg2 from "../assets/lg2.jpg";
import lg3 from "../assets/lg3.jpg";
import lg4 from "../assets/lg4.png";

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};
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

import lg01 from "../assets/lg01.jpg";
import lg02 from "../assets/lg02.jpg";
import lg03 from "../assets/lg03.jpg";
import lg04 from "../assets/lg04.jpg";
import lg05 from "../assets/lg05.jpg";
import lg06 from "../assets/lg06.jpg";
import servicesFeature from "../assets/servicesFeature.png";


const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2 } }
};

// Service data for the new section
const services = [
  {
    img: lg01,
    title: "Strategy & Planning",
    desc: (
      <div className="text-left">
        –Target Audience Research. <br />
        –Market & Competitor Analysis. <br />
        –Lead Generation Funnel Design.
      </div>
    ),
  },
  {
    img: lg02,
    title: "Data & Prospecting",
    desc: (
      <div className="text-left">
        –Database Building / List Creation  <br />
        –CRM Setup & Management <br />
        –Lead Scoring – Rank leads based on engagement, fit, and intent.
      </div>
    ),
  },
  {
    img: lg03,
    title: "Outreach Campaigns",
    desc: (
      <div className="text-left">
        –Email Outreach Campaigns – Cold email, nurture sequences, drip campaigns. <br />
        –LinkedIn Outreach – Connect, message, and nurture leads on LinkedIn. <br />
        –Telemarketing / Cold Calling – Pre-qualify leads via phone.
      </div>
    ),
  },
  {
    img: lg04,
    title: "Digital Marketing for Lead Generation",
    desc: (
      <div className="text-left">
        –SEO (Search Engine Optimization) <br />
        –Paid Ads (PPC) – Google Ads, Meta Ads, LinkedIn Ads, etc. <br />
        –Landing Page Creation – High-converting pages with forms and calls-to-action.
      </div>
    ),
  },
  {
    img: lg05,
    title: "Lead Capture & Conversion Tools",
    desc: (
      <div className="text-left">
        –Lead Forms / Popups / Chatbots  <br />
        –Lead Magnet Development <br />
        –Appointment Setting
      </div>
    ),
  },
  {
    img: lg06,
    title: "Nurturing & Analytics",
    desc: (
      <div className="text-left">
        –Email Drip Sequences  <br />
        –Retargeting Ads  <br />
        –A/B Testing – Test subject lines, CTAs, landing pages to improve conversion rates.
      </div>
    ),
  },
];


const LeadGeneration = () => {
  const [activeService, setActiveService] = useState(null);
  const [isDark, setIsDark] = useState(false);

  const toggleService = (idx) => {
    setActiveService(activeService === idx ? null : idx);
  };

  return (
    <>
      <Helmet>
        <title>Virtual Assistant for Lead Generation | B2B Sales Support Services</title>
        <meta name="description" content="Boost your sales with expert B2B lead generation virtual assistants. Global Assist Inc provides targeted prospecting and sales support to help businesses grow." />
      </Helmet>
      <style>{`
        body > div > div > header { display: none !important; }
      `}</style>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
        <Header isDark={isDark} setIsDark={setIsDark} showThemeToggle={true} />
      </div>
      <div >
        <div className={`transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>

          {/* Feature Section */}
          <section className="w-full">
            <img
              src="https://res.cloudinary.com/des5hl5nf/image/upload/v1773075881/austin-distel-tLZhFRLj6nY-unsplash_ymvztf.jpg"
              alt="Services Features"
              className="w-full h-auto"
            />
          </section>

          {/* Glass Morphism Card */}
          <div className="relative -mt-12 sm:-mt-16 md:-mt-24 px-4 sm:px-8 md:px-16">
            <div className={`backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border-2 md:border-[3px] ${isDark ? 'bg-gray-800/30 border-gray-700' : 'bg-white/30 border-white'}`}>
              <div className="max-w-5xl mx-auto">
                <div className="text-white mb-4 md:mb-6">
                  <p className="text-xs sm:text-sm font-medium mb-3 md:mb-4"><span className={isDark ? 'text-gray-300' : 'text-black'}>SERVICE /</span>  <span className="text-[#553982]"> LEAD GENERATION</span></p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] bg-clip-text text-transparent"> Customer Experience, with Our Call Centre Support</h2>
                    </div>
                    <div>
                      <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-black'}`}> In today's competitive business landscape, providing exceptional customer service is paramount. That's where our Call Centre Support comes in. With a team of skilled professionals, we ensure seamless communication and resolution of queries, enhancing overall customer satisfaction.</p>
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
          {/* {[
            {
              image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773077537/geralt-problem-6609450_1280_zzynqq.jpg",
              title: " Problem Solvers\n Extraordinaire",
              text: "Admins thrive in dynamic environments, adept at troubleshooting various issues.",
              reverse: false,
            },
            {
              image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773077762/e_5_jw00n0.png",
              title: "Confidentiality and \n Trust",
              text:
                "Trustworthiness is paramount for admins, handling sensitive information with discretion, earning respect.",
              reverse: true,
            },
            {
              image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773077873/e_6_pznaze.png",
              title: "Streamlined\n Operations",
              text:
                "Admin assistants ensure smooth operations. They manage, schedules and coordinate meetings, allowing executives to focus on priorities.",
              reverse: false,
            },
            {
              image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773077943/e_7_kc3zqm.png",
              title: "Effective\n Communication",
              text:
                "Executive assistants excel in communication, acting as liaisons. They ensure accurate, prompt message conveyance.",
              reverse: true,
            },
          ].map(({ image, title, text, reverse }, idx) => (
            <div
              key={idx}
              className="max-w-7xl mx-auto px-6 md:px-12 py-14 grid md:grid-cols-2 gap-16 items-center"
            >
              
              <motion.div
                className={reverse ? "md:order-2" : "md:order-1"}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
              >
                <h2 className={`text-3xl md:text-4xl font-bold font-inter mb-4 whitespace-pre-line ${isDark ? 'text-blue-400' : 'text-gray-900'}`}>
                  {title}
                </h2>
                <p className={`font-inter ${isDark ? 'text-gray-400' : 'text-[#555]'}`}>{text}</p>
              </motion.div>

              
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
          ))} */}
          <div className={`overflow-x-hidden overflow-y-auto scrollbar-hide ${isDark ? 'bg-gray-900' : 'bg-white'}`}>




            <motion.section
              className="py-8 sm:py-12 md:py-22 max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-start"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={fadeUp}
            >
              {/* Left Text */}
              <motion.div className="mt-4 sm:mt-6 md:mt-20" variants={fadeUp}>
                <h2 className={`text-2xl sm:text-3xl font-semibold mb-4 sm:mb-5 ${isDark ? 'text-blue-400' : 'text-[#061C3A]'}`}>Targeted Approach</h2>
                <p className={`text-sm mb-6 sm:mb-8 ${isDark ? 'text-gray-400' : 'text-[#333]'}`}>
                  Employing advanced techniques to reach your ideal audience, ensuring every lead is a potential customer.
                </p>
                <h2 className={`text-2xl sm:text-3xl font-semibold mb-4 sm:mb-5 ${isDark ? 'text-blue-400' : 'text-[#061C3A]'}`}>Multi-Channel Strategy</h2>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-[#333]'}`}>
                  Utilizing social media, email, content marketing, and more to maximize reach and engagement.
                </p>
              </motion.div>

              {/* Right Image Collage */}
              <motion.div className="flex flex-col md:flex-row gap-4 sm:gap-6 w-full" variants={fadeUp}>
                <div className="relative h-[250px] sm:h-[300px] md:h-[420px] w-full md:w-1/2 rounded-xl overflow-hidden md:translate-y-14">
                  <img src={lg1} alt="Main" className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col gap-3 sm:gap-4 w-full md:w-1/2">
                  <div className="h-[180px] sm:h-[240px] rounded-xl overflow-hidden">
                    <img src={lg2} alt="Side 1" className="w-full h-full object-cover" />
                  </div>
                  <div className="h-[140px] sm:h-[180px] rounded-xl overflow-hidden">
                    <img src={lg3} alt="Side 2" className="w-full h-full object-cover" />
                  </div>
                </div>
              </motion.div>
            </motion.section>

            {/* Quality & Optimization */}
            <motion.section
              className="py-12 sm:py-16 md:py-20 max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={fadeUp}
            >
              <motion.div variants={fadeUp}>
                <img src={lg4} alt="Lead Quality" className="rounded-xl w-full h-auto object-cover" />
              </motion.div>
              <motion.div variants={fadeUp}>
                <h2 className={`text-2xl sm:text-3xl font-semibold mb-4 sm:mb-5 ${isDark ? 'text-blue-400' : 'text-[#061C3A]'}`}>Quality Over Quantity</h2>
                <p className={`text-sm mb-6 sm:mb-8 ${isDark ? 'text-gray-400' : 'text-[#333]'}`}>
                  Prioritizing quality leads, focusing on delivering prospects genuinely interested in your offer.
                </p>
                <h2 className={`text-2xl sm:text-3xl font-semibold mb-4 sm:mb-5 ${isDark ? 'text-blue-400' : 'text-[#061C3A]'}`}>Continuous Optimization</h2>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-[#333]'}`}>
                  Constantly monitoring and optimizing strategies to ensure optimal performance, keeping your pipeline filled with high-quality leads.
                </p>
              </motion.div>
            </motion.section>

            {/* Added Services Section */}
            <motion.section
              className={`px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-14 md:py-16 ${isDark ? 'bg-gray-900' : 'bg-white'}`}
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
                    className="flex flex-col items-center text-center"
                    variants={fadeUp}
                  >
                    <div
                      className="relative group rounded-xl overflow-hidden shadow-md cursor-pointer w-full"
                      onClick={() => toggleService(idx)}
                    >
                      <img
                        src={service.img}
                        alt={service.title}
                        className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className={`absolute inset-0 bg-black/70 flex flex-col items-start justify-center text-white p-3 sm:p-4 transition-all duration-500 md:opacity-0 md:transform md:-translate-x-full md:group-hover:opacity-100 md:group-hover:translate-x-0 ${activeService === idx ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'
                          }`}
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
            <HelloSection isDark={isDark} />
            <div className="mt-24" />
          </div>
        </div>
      </div>
    </>
  );
};

export default LeadGeneration;