import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Header from "../components/Header";
import vmabg from "../assets/vmabg.png";
import mva2 from "../assets/mva2.png";
import mva3 from "../assets/mva3.png";
import mva4 from "../assets/mva4.png";
import mva5 from "../assets/mva5.png";
import mva6 from "../assets/mva6.png";
import GetInTouch from "../components/GetInTouch";
import email from "../assets/email.png";
import calendar from "../assets/calender.png";
import work from "../assets/work.png";
import files from "../assets/files.png";
import travel from "../assets/travel.png";
import meet from "../assets/meet.png";
import HelloSection from "../components/HelloSection";
import medical1 from "../assets/medical1.png";
import medical2 from "../assets/medical2.png";
import medical3 from "../assets/medical3.png";
import medical4 from "../assets/medical4.png";
import medical5 from "../assets/medical5.png";
import medical6 from "../assets/medical6.png";
import servicesFeature from "../assets/servicesFeature.png";

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};
const features = [
  {
    title: "Specialized in Healthcare",
    desc: "We’re not your average virtual assistant service. Our team specializes in serving the medical industry, ensuring that your sensitive data and operations are in expert hands.",
  },
  {
    title: "Efficient Operations",
    desc: "Time is precious in healthcare. Our VAs optimize your workflows, from managing appointments to processing insurance claims so that you can work more efficiently.",
  },
  {
    title: "Personalized Support",
    desc: "We understand that every medical practice is unique. That’s why we offer tailored solutions to fit your specific needs, whether you’re a solo practitioner or a large clinic.",
  },
  {
    title: "Cost-Effective Solutions",
    desc: "Say goodbye to the expenses of hiring full-time administrative staff. Our flexible pricing plans allow you to save money while receiving top-notch support.",
  },
  {
    title: "Reliable Partnership",
    desc: "With Global Assist, you can trust that you’re partnering with a team committed to your success. Our VAs undergo rigorous training and quality control measures to ensure consistent, reliable service.",
  },
];

const services = [
  {
    img: medical1,
    title: "Administrative & Scheduling Support",
    desc: (
      <div className="text-left">
        Appointment scheduling & rescheduling <br />
        - Calendar management for doctors and staff <br />
        - Patient reminder calls, texts, or emails
      </div>
    ),
  },
  {
    img: medical2,
    title: "Patient Communication & Front Desk Support",
    desc: (
      <div className="text-left">
        Answering patient calls and emails <br />
        - Managing live chat or portal inquiries <br />
        - Patient intake & onboarding
      </div>
    ),
  },
  {
    img: medical3,
    title: "Medical Documentation",
    desc: (
      <div className="text-left">
        Medical transcription (doctor’s dictations, notes, reports) <br />
        - Updating Electronic Health Records (EHR/EMR) <br />
        - Preparing discharge summaries & referral letters
      </div>
    ),
  },
  {
    img: medical4,
    title: "Billing & Insurance Support",
    desc: (
      <div className="text-left">
        Medical billing & coding support (CPT/ICD codes) <br />
        - Claims submission & follow-ups with insurance companies <br />
        - Verifying insurance eligibility
      </div>
    ),
  },
  {
    img: medical5,
    title: "Back-Office & Data Management",
    desc: (
      <div className="text-left">
        Data entry for patient records & medical forms <br />
        - Managing lab reports and test results <br />
        - Organizing medical documentation & compliance records
      </div>
    ),
  },
  {
    img: medical6,
    title: "Telehealth Assistance",
    desc: (
      <div className="text-left">
        Setting up telemedicine appointments <br />
        - Assisting patients with video consultations <br />
        - Troubleshooting patient login/tech issues
      </div>
    ),
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

function MedicalVirtualAssistance() {
  const [activeService, setActiveService] = useState(null);
  const [isDark, setIsDark] = useState(false);

  const toggleService = (idx) => {
    setActiveService(activeService === idx ? null : idx);
  };

  return (
    <>
      <Helmet>
        <title>Medical Virtual Assistant Services for Healthcare Professionals</title>
        <meta name="description" content="Enhance efficiency with remote medical office assistants. Global Assist Inc offers reliable virtual assistant services for healthcare professionals and medical practices." />
      </Helmet>
      <style>{`
        body > div > div > header { display: none !important; }
      `}</style>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
        <Header isDark={isDark} setIsDark={setIsDark} showThemeToggle={true} />
      </div>
      <div  >
        <div className={`font-sans transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-[#222]'}`}>
          {/* HERO SECTION - Heading Left, Image Right */}

          {/* Feature Section */}
          <section className="w-full">
            <img
              src="https://res.cloudinary.com/des5hl5nf/image/upload/v1773075474/medium-shot-doctor-with-headphones_orex6o.jpg"
              alt="Services Features"
              className="w-full h-auto"
            />
          </section>

          {/* Glass Morphism Card */}
          <div className="relative -mt-12 sm:-mt-16 md:-mt-24 px-4 sm:px-8 md:px-16">
            <div className={`backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border-2 md:border-[3px] ${isDark ? 'bg-gray-800/30 border-gray-700' : 'bg-white/30 border-white'}`}>
              <div className="max-w-5xl mx-auto">
                <div className="text-white mb-4 md:mb-6">
                  <p className="text-xs sm:text-sm font-medium mb-3 md:mb-4"><span className={isDark ? 'text-gray-300' : 'text-black'}>SERVICE /</span>  <span className="text-[#553982]">Medical Virtual Assistance</span></p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] bg-clip-text text-transparent">MEDICAL VIRTUAL
                        ASSISTANCE</h2>
                    </div>
                    <div>
                      <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-black'}`}> At Global Assist, we're dedicated to simplifying your medical practice's administrative tasks, so you can focus on what truly matters: your patients. Our specialized Virtual Assistant (VA) services are designed to streamline your operations and boost efficiency. Here's why you should choose us</p>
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
              image: "https://www.theglobalassist.com/assets/mva6-ob7KJLJp.png",
              title: " Specialized in \n Healthcare",
              text: "We’re not your average virtual assistant service. Our team specializes in serving the medical industry, ensuring that your sensitive data and operations are in expert hands.",
              reverse: false,
            },
            {
              image: "https://www.theglobalassist.com/assets/mva5-BNUHy3xA.png",
              title: "Efficient\n Operations",
              text:
                "Time is precious in healthcare. Our VAs optimize your workflows, from managing appointments to processing insurance claims so that you can work more efficiently.",
              reverse: true,
            },
            {
              image: "https://www.theglobalassist.com/assets/mva4-BaXvylV_.png",
              title: "Personalized\n Support",
              text:
                "We understand that every medical practice is unique. That’s why we offer tailored solutions to fit your specific needs, whether you’re a solo practitioner or a large clinic.",
              reverse: false,
            },
            {
              image: "https://www.theglobalassist.com/assets/mva2-BwFAvdoN.png",
              title: "Reliable \nPartnership",
              text:
                "With Global Assist, you can trust that you’re partnering with a team committed to your success. Our VAs undergo rigorous training and quality control measures to ensure consistent, reliable service.",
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



          {/* Contact Section */}
          <motion.div
            className="mt-24"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
          >
            <section className={`px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-14 md:py-16 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
              {/* Heading */}
              <div className="text-center mb-8 sm:mb-10">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
                  <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    Your Virtual Partner in Patient-Centered Care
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
                  focus on growth. From calendar and email management to travel planning
                  and CRM updates, we ensure your operations run like clockwork.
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
                    <div className="relative group rounded-xl overflow-hidden shadow-md cursor-pointer w-full"
                      onClick={() => toggleService(idx)}>
                      {/* Image */}
                      <img
                        src={service.img}
                        alt={service.title}
                        className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Hover/Tap Overlay */}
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
            </section>
          </motion.div>
          <HelloSection isDark={isDark} />
        </div>
      </div>
    </>
  );
}

export default MedicalVirtualAssistance;