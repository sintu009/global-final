import React, { useState } from 'react';
import { Helmet } from "react-helmet-async";
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Header from "../components/Header";
import bdHero from "../assets/bd-hero.png";
import bd2 from "../assets/bd2.png";
import GetInTouch from '../components/GetInTouch';
import HelloSection from '../components/HelloSection';
import bdproject1 from "../assets/bdproject1.png";
import bdproject2 from "../assets/bdproject2.png";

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

import sale1 from '../assets/sale1.jpg';
import sale2 from '../assets/sale2.jpg';
import sale3 from '../assets/sale3.jpg';
import sale4 from '../assets/sale4.jpg';
import sale5 from '../assets/sale5.jpg';
import sale6 from '../assets/sale6.jpg';
import servicesFeature from "../assets/servicesFeature.png";


const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};


const AnimatedSection = ({ children }) => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.15 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

// Animation variant for the new section
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2 } }
};

export default function BusinessDevelopment() {
  const [isDark, setIsDark] = useState(false);
  const [activeService, setActiveService] = useState(null);

  const toggleService = (idx) => {
    setActiveService(activeService === idx ? null : idx);
  };

  const services = [
    {
      img: sale1,
      title: "Strategy & Market Research",
      desc: (
        <div className="text-left">
          –Business Growth Strategy  <br />
          –Market & Competitor Analysis  <br />
          –Target Audience Development
        </div>
      ),
    },
    {
      img: sale2,
      title: "Partnership & Networking",
      desc: (
        <div className="text-left">
          –Strategic Partnerships / Alliances <br />
          –Channel / Reseller Development <br />
          –Industry Event Representation
        </div>
      ),
    },
    {
      img: sale3,
      title: "Lead Generation & Client Acquisition",
      desc: (
        <div className="text-left">
          –Outbound Prospecting  <br />
          –Inbound Strategy Support  <br />
          –Appointment Setting / Demo Scheduling
        </div>
      ),
    },
    {
      img: sale4,
      title: "Training & Consulting",
      desc: (
        <div className="text-left">
          –Sales & BD Training  <br />
          –Negotiation & Closing Techniques <br />
          –Account Management & Customer Success
        </div>
      ),
    },
    {
      img: sale5,
      title: "Reporting & Continuous Improvement",
      desc: (
        <div className="text-left">
          –Weekly/Monthly BD Reporting <br />
          –Market Feedback Loop <br />
          –Competitive Intelligence Updates
        </div>
      ),
    },
    {
      img: sale6,
      title: "Sales Pipeline & Process Optimization",
      desc: (
        <div className="text-left">
          –Pipeline Development  <br />
          –Sales Playbook Creation <br />
          –Automation & Tools
        </div>
      ),
    },
  ];

  return (
    <>
      <Helmet>
        <title>Virtual Assistant Business Development Services | Growth Support</title>
        <meta name="description" content="Drive business growth with expert virtual assistants. Global Assist Inc provides strategic support to help businesses expand and achieve their goals." />
      </Helmet>
      <style>{`
        body > div > div > header { display: none !important; }
      `}</style>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
        <Header isDark={isDark} setIsDark={setIsDark} showThemeToggle={true} />
      </div>
      <div className={`font-['Roboto'] text-[#0f0e1b] font-roboto transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-[#222]'}`}>
        {/* Feature Section */}
        <section className="w-full">
          <img
            src="https://res.cloudinary.com/des5hl5nf/image/upload/v1773076101/90929_kysoct.jpg"
            alt="Services Features"
            className="w-full h-auto"
          />
        </section>

        {/* Glass Morphism Card */}
        <div className="relative -mt-12 sm:-mt-16 md:-mt-24 px-4 sm:px-8 md:px-16">
          <div className={`backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border-2 md:border-[3px] ${isDark ? 'bg-gray-800/30 border-gray-700' : 'bg-white/30 border-white'}`}>
            <div className="max-w-5xl mx-auto">
              <div className="text-white mb-4 md:mb-6">
                <p className="text-xs sm:text-sm font-medium mb-3 md:mb-4"><span className={isDark ? 'text-gray-300' : 'text-black'}>SERVICE /</span>  <span className="text-[#553982]">Business Development</span></p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] bg-clip-text text-transparent"> Global Assist: Your Partner in Business Development</h2>
                  </div>
                  <div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-black'}`}>Global Assist Inc. is a leading 360-degree Business solution firm with offices in the USA, Canada, India, and the Philippines and branches spread globally. We identify with the importance of your work and make sure that your requirements are looked after in the best way possible.
                    </p>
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



        {/* EXPERIENCE & SOLUTIONS */}
        <AnimatedSection>
          <section className="px-4 sm:px-6 py-12 sm:py-16 md:py-20 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 sm:gap-10 md:gap-12">
            <div className="flex-1">
              <img src={bd2} alt="Experience" className="w-full max-w-md mx-auto" />
            </div>
            <div className="flex-1 space-y-6 sm:space-y-8">
              <div>
                <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-3 ${isDark ? 'text-gray-200' : 'text-[#061C3A]'}`}>Experience</h2>
                <p className={`text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-[#4D4D4D]'}`}>
                  With years of experience in business development, we have a proven track record of delivering
                  results for our clients. We've helped businesses across industries achieve their goals.
                </p>
              </div>
              <div>
                <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-3 ${isDark ? 'text-gray-200' : 'text-[#061C3A]'}`}>Tailored Solutions</h2>
                <p className={`text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-[#4D4D4D]'}`}>
                  We understand that every business is unique, which is why we take a customized approach to each client.
                  Our solutions are tailored to your specific needs, ensuring maximum effectiveness and ROI.
                </p>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* SUPPORT & RESULTS */}
        <AnimatedSection>
          <section className="px-4 sm:px-6 py-12 sm:py-16 md:py-20 max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-8 sm:gap-10 md:gap-12">
            <div className="flex-1 space-y-6 sm:space-y-8">
              <div>
                <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-3 ${isDark ? 'text-gray-200' : 'text-[#061C3A]'}`}>Dedicated Support</h2>
                <p className={`text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-[#4D4D4D]'}`}>
                  When you partner with Global Assist, you're not just another client – you're part of our family.
                  Our dedicated team will be by your side every step of the way, offering guidance, support, and
                  expertise whenever you need it.
                </p>
              </div>
              <div>
                <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-3 ${isDark ? 'text-gray-200' : 'text-[#061C3A]'}`}>Proven Results</h2>
                <p className={`text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-[#4D4D4D]'}`}>
                  Don't just take our word for it – our results speak for themselves. We've helped countless businesses
                  increase their revenue, expand their market reach, and achieve sustainable growth.
                </p>
              </div>
            </div>
            <div className="flex-1">
              <img src={bd2} alt="Support" className="w-full max-w-md mx-auto" />
            </div>
          </section>
        </AnimatedSection>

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
