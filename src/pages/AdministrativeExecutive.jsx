import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Header from "../components/Header";
import adminHero from "../assets/adminHero.png";
import leftDeco from "../assets/leftDeco.png";
import rightDeco from "../assets/rightDeco.png";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import GetInTouch from '../components/GetInTouch';
import email from "../assets/email.png";
import calendar from "../assets/calender.png";
import work from "../assets/work.png";
import files from "../assets/files.png";
import travel from "../assets/travel.png";
import meet from "../assets/meet.png";
import HelloSection from "../components/HelloSection";
import as7 from "../assets/as7.png";
import as8 from "../assets/as8.png";
import as9 from "../assets/as9.png";
import as10 from "../assets/as10.png";
import as11 from "../assets/as11.png";
import as12 from "../assets/as12.png";
import servicesFeature from "../assets/servicesFeature.png";


const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2 } },
};

export default function AdministrativeExecutive() {
  const [isDark, setIsDark] = useState(false);

  const services = [
    {
      img: email,
      title: "Email Management",
      desc: (
        <div className="text-left">
          We declutter, organize, and manage your inbox.<br />
          - Sort & prioritize emails <br />
          - Flag important conversations <br />
          - Automate responses <br />
        </div>
      ),
    },
    {
      img: calendar,
      title: "Calendar Management",
      desc: (
        <div className="text-left">
          Never miss a meeting or deadline. <br />
          - Schedule & reschedule events <br />
          - Set reminders & alerts <br />
          - Coordinate across time zones
        </div>
      ),
    },
    {
      img: work,
      title: "Data Entry Management",
      desc: (
        <div className="text-left">
          Keep your information accurate and accessible. <br />
          - Clean & update records <br />
          - Manage spreadsheets & CRMs <br />
          - Ensure data accuracy
        </div>
      ),
    },
    {
      img: files,
      title: "Filing & Documentation",
      desc: (
        <div className="text-left">
          We create, organize, and store your essential files. <br />
          - Draft formal documents <br />
          - Format & proofread content <br />
          - Maintain secure archives
        </div>
      ),
    },
    {
      img: travel,
      title: "Travel Arrangements",
      desc: (
        <div className="text-left">
          Plan and book stress-free business travel. <br />
          - Book flights & hotels <br />
          - Create travel itineraries <br />
          - Manage last-minute changes
        </div>
      ),
    },
    {
      img: meet,
      title: "Project Management",
      desc: (
        <div className="text-left">
          Keep projects on track and under control. <br />
          - Track progress & deadlines <br />
          - Assign and manage tasks <br />
          - Coordinate team efforts
        </div>
      ),
    },
    {
      img: as7,
      title: "Research & Reports",
      desc: (
        <div className="text-left">
          Get detailed, data-backed insights quickly. <br />
          - Market and competitor research <br />
          - Custom report generation <br />
          - Summarize complex data
        </div>
      ),
    },
    {
      img: as8,
      title: "CRM Management",
      desc: (
        <div className="text-left">
          Keep your client relationships organized and updated. <br />
          - Manage contacts & leads <br />
          - Monitor engagement history <br />
          - Clean & update records
        </div>
      ),
    },
    {
      img: as9,
      title: "Lead Generation",
      desc: (
        <div className="text-left">
          Identify and deliver quality leads. <br />
          - Research prospects <br />
          - Build lead lists <br />
          - Qualify potential customers
        </div>
      ),
    },
    {
      img: as10,
      title: "Transaction Coordination",
      desc: (
        <div className="text-left">
          Streamline deals and documentation from start to close. <br />
          - Track paperwork & deadlines <br />
          - Liaise with all stakeholders <br />
          - Manage contract logistics
        </div>
      ),
    },
    {
      img: as11,
      title: "Proposal Drafting",
      desc: (
        <div className="text-left">
          Craft compelling proposals that win business. <br />
          - Write & format proposals <br />
          - Tailor content to client <br />
          - Ensure timely delivery
        </div>
      ),
    },
    {
      img: as12,
      title: "Minutes of the Meeting",
      desc: (
        <div className="text-left">
          Accurate meeting summaries for clear communication. <br />
          - Record key discussion points <br />
          - Highlight action items <br />
          - Distribute final minutes
        </div>
      ),
    },
  ];


  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeService, setActiveService] = useState(null);

  const servicesControls = useAnimation();
  const [servicesRef, servicesInView] = useInView({ threshold: 0.05, triggerOnce: false });

  useEffect(() => {
    if (servicesInView) {
      servicesControls.start("visible");
    } else {
      servicesControls.start("hidden");
    }
  }, [servicesControls, servicesInView]);

  const helloControls = useAnimation();
  const [helloRef, helloInView] = useInView({ threshold: 0.05, triggerOnce: false });

  useEffect(() => {
    if (helloInView) {
      helloControls.start("visible");
    } else {
      helloControls.start("hidden");
    }
  }, [helloControls, helloInView]);


  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? featureCards.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === featureCards.length - 1 ? 0 : prev + 1));
  };

  const toggleService = (idx) => {
    setActiveService(activeService === idx ? null : idx);
  };

  return (
    <>
      <Helmet>
        <title>Best Virtual Assistant Services for Administrative & Executive Support</title>
        <meta name="description" content="Get professional admin support with top executive virtual assistant services. Global Assist Inc helps businesses manage tasks efficiently and stay organized." />
      </Helmet>
      <style>{`
        body > div > div > header { display: none !important; }
      `}</style>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
        <Header isDark={isDark} setIsDark={setIsDark} showThemeToggle={true} />
      </div>
      <div  >
        <div className={`font-sans relative transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-[#222]'}`}>

          {/* Feature Section */}
          <section className="w-full">
            <img
              src="https://res.cloudinary.com/des5hl5nf/image/upload/v1773075379/entering-data_nt5fh6.jpg"
              alt="Services Features"
              className="w-full h-auto"
            />
          </section>

          {/* Glass Morphism Card */}
          <div className="relative -mt-12 sm:-mt-16 md:-mt-24 px-4 sm:px-8 md:px-16">
            <div className={`backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border-2 md:border-[3px] ${isDark ? 'bg-gray-800/30 border-gray-700' : 'bg-white/30 border-white'}`}>
              <div className="max-w-5xl mx-auto">
                <div className="text-white mb-4 md:mb-6">
                  <p className="text-xs sm:text-sm font-medium mb-3 md:mb-4"><span className={isDark ? 'text-gray-300' : 'text-black'}>SERVICE /</span>  <span className="text-[#553982]">Administrative Executive
                  </span></p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] bg-clip-text text-transparent">Unlocking Efficiency : <br />
                        Administrative & <br />
                        Executive Assistant</h2>
                    </div>
                    <div>
                      <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-black'}`}>In the fast-paced world of business, having a reliable Administrative or Executive Assistant is like having a trusted ally by your side. Here's why:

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
          {[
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



          {/* Feature Cards */}


          <motion.section
            ref={servicesRef}
            animate={servicesControls}
            initial="hidden"
            variants={fadeUp}
            className={`px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-14 md:py-16 ${isDark ? 'bg-gray-900' : 'bg-white'}`}
          >
            {/* Heading */}
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
                <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Let Us Organize Your Day
                </span>
              </h2>
            </div>

            {/* Intro text */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-52 mb-8 sm:mb-10 md:mb-12">
              <p className={`text-base sm:text-lg font-semibold leading-relaxed ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                From managing schedules to automating follow-ups, we handle the
                following tasks so you can focus on the big picture.
              </p>
              <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Our Admin Support team takes care of time-consuming tasks so you can
                focus on growth.<br />From calendar and email management to travel planning
                and CRM updates, we ensure your operations run like clockwork.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {services.map((service, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative group rounded-xl overflow-hidden shadow-md cursor-pointer w-full"
                    onClick={() => toggleService(idx)}>
                    <img
                      src={service.img}
                      alt={service.title}
                      className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 bg-black/70 flex flex-col items-start justify-center text-white p-3 sm:p-4 transition-all duration-500 md:opacity-0 md:transform md:-translate-x-full md:group-hover:opacity-100 md:group-hover:translate-x-0 ${activeService === idx ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'
                        }`}
                    >
                      <div className="text-sm sm:text-base text-left">
                        {service.desc}
                      </div>
                    </div>
                  </div>
                  <h3 className={`mt-3 sm:mt-4 font-semibold text-base sm:text-lg ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{service.title}</h3>
                </div>
              ))}
            </div>
          </motion.section>
          <HelloSection isDark={isDark} />
        </div>
      </div>
    </>
  );
}
