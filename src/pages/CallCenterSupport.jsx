import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import Header from "../components/Header";
import { motion } from "framer-motion";
import heroImage from "../assets/callHero.png";
import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";
import icon3 from "../assets/icon3.png";
import icon4 from "../assets/icon4.png";
import HelloSection from "../components/HelloSection";
import GetInTouch from '../components/GetInTouch';
import ccs1 from "../assets/ccs1.png";
import ccs2 from "../assets/ccs2.png";
import ccs3 from "../assets/ccs3.png";
import ccs4 from "../assets/ccs4.png";
import ccs5 from "../assets/ccs5.png";
import ccs6 from "../assets/ccs6.png";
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
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: "easeOut" }
  }
};

export default function CallCenterSupport() {
  const [isDark, setIsDark] = useState(false);
  const [activeService, setActiveService] = useState(null);

  const toggleService = (idx) => {
    setActiveService(activeService === idx ? null : idx);
  };

  const services = [
    {
      img: ccs1,
      title: "Answer & Route Calls",
      desc: (
        <div className="text-left">
          We manage your call flow with professionalism. <br />
          - Make customer follow-ups <br />
          - Track call performance <br />
          - Inbound & Outbound Call Support
        </div>
      ),
    },
    {
      img: ccs2,
      title: "Real-time Chat Handling",
      desc: (
        <div className="text-left">
          Instant answers, better conversions. <br />
          - Respond to customer queries <br />
          - Offer 24/7 assistance <br />
          - Live Chat Support
        </div>
      ),
    },
    {
      img: ccs3,
      title: "Answering Phone Calls",
      desc: (
        <div className="text-left">
          Greet customers warmly. <br />
          - Resolve basic inquiries <br />
          - Forward important calls <br />
          - Friendly, fast, and brand-aligned service
        </div>
      ),
    },
    {
      img: ccs4,
      title: "Appointment Setting",
      desc: (
        <div className="text-left">
          Let us handle your bookings and scheduling. <br />
          - Confirm appointments <br />
          - Send reminders & follow-ups <br />
          - Manage calendar slots
        </div>
      ),
    },
    {
      img: ccs5,
      title: "Database Maintenance",
      desc: (
        <div className="text-left">
          Keep customer data accurate and clean. <br />
          - Update contact records <br />
          - Remove duplicates <br />
          - Organize segmented lists
        </div>
      ),
    },
    {
      img: ccs6,
      title: "Lead Nurturing",
      desc: (
        <div className="text-left">
          Turn prospects into loyal customers. <br />
          - Follow-up via email/call <br />
          - Share helpful content <br />
          - Build trust over time
        </div>
      ),
    },
  ];


  return (
    <>
      <Helmet>
        <title>Virtual Call Center Support Services | Remote Customer Service Assistants</title>
        <meta name="description" content="Enhance customer service with professional virtual call center support. Global Assist Inc provides remote assistants for call handling and customer engagement." />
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
              src="https://res.cloudinary.com/des5hl5nf/image/upload/v1773075938/baljinnyam-munkhgerel-wnpf3Q5pkXA-unsplash_msczyu.jpg"
              alt="Services Features"
              className="w-full h-auto"
            />
          </section>

          {/* Glass Morphism Card */}
          <div className="relative -mt-12 sm:-mt-16 md:-mt-24 px-4 sm:px-8 md:px-16">
            <div className={`backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border-2 md:border-[3px] ${isDark ? 'bg-gray-800/30 border-gray-700' : 'bg-white/30 border-white'}`}>
              <div className="max-w-5xl mx-auto">
                <div className="text-white mb-4 md:mb-6">
                  <p className="text-xs sm:text-sm font-medium mb-3 md:mb-4"><span className={isDark ? 'text-gray-300' : 'text-black'}>SERVICE /</span>  <span className="text-[#553982]"> CALL CENTER SUPPORT</span></p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] bg-clip-text text-transparent">Customer Experience,
                        with Our Call Centre
                        Support</h2>
                    </div>
                    <div>
                      <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-black'}`}>In today's competitive business landscape, providing exceptional customer service is paramount. That's where our Call Centre Support comes in. With a team of skilled professionals, we ensure seamless communication and resolution of queries, enhancing overall customer satisfaction.</p>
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
          <div className={isDark ? 'text-gray-200' : 'text-[#222]'}>

            <motion.section
              className={`px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-14 md:py-16 ${isDark ? 'bg-gray-900' : 'bg-white'}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={fadeUp}
            >
              {/* Heading */}
              <div className="text-center mb-8 sm:mb-10">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
                  <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    Talk to Our Expert
                  </span>
                </h2>
              </div>


              {/* Section Template */}
              {[
                {
                  image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773159697/e_12_uykq3a.png",
                  title: " 24/7 Availability",
                  text: "Our call centre operates non-stop, ensuring prompt assistance anytime. Day or night, weekends, or holidays, we're here for your customers.",
                  reverse: false,
                },
                {
                  image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773077762/e_5_jw00n0.png",
                  title: "Multichannel \n Communication",
                  text:
                    "Customers expect support across various channels. We handle calls, emails, chats, and social media inquiries efficiently, ensuring a seamless experience.",
                  reverse: true,
                },
                {
                  image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773159856/e_14_s0nnl5.png",
                  title: "Data-Driven Insights",
                  text:
                    "Beyond immediate resolutions, we offer valuable insights from customer interactions. Through detailed analytics, we identify trends, pain points, and ways to enhance satisfaction.",
                  reverse: false,
                },
                {
                  image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773159821/e_15_jy96we.png",
                  title: "Tailored Solutions",
                  text:
                    "Every business is unique, so are its service needs. Our Call Centre Support is customizable to your requirements, from basic queries to technical support.",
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
              {/* Intro text */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-52 mb-8 sm:mb-10 md:mb-12">
                <p className={`text-base sm:text-lg font-semibold leading-relaxed ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                  From live chat to helpdesk management, we handle every query with professionalism and empathy.
                </p>
                <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  We represent your brand with care, speed, and precision. Customer service isn't a department—it's your brand promise. We help you<br />keep it.
                </p>
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                {services.map((service, idx) => (
                  <motion.div
                    key={idx}
                    className="flex flex-col items-center text-center"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}
                    variants={fadeUp}
                    transition={{ delay: idx * 0.1 }}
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
            </motion.section>

            <HelloSection isDark={isDark} />
            <div className="mt-24" />
          </div>
        </div>
      </div>
    </>
  );
}
