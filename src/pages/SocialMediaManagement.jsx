import React, { useState } from 'react';
import { Helmet } from "react-helmet-async";
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HelloSection from '../components/HelloSection';
import smm1 from '../assets/smm1.png';
import smm6 from '../assets/smm1.2.png';
import smm2 from '../assets/smm6.jpg';
import smm3 from '../assets/smm7.jpg';
import smm4 from '../assets/smm8.jpg';
import smm5 from '../assets/smm9.jpg';
import smm7 from '../assets/smm7.png';
import smm8 from '../assets/smm8.png';
import smm9 from '../assets/smm9.png';
import smmproject1 from '../assets/smmproject1.png';
import smmproject2 from '../assets/smmproject2.png';
import email from "../assets/email.png";
import calendar from "../assets/calender.png";
import work from "../assets/work.png";
import files from "../assets/files.png";
import travel from "../assets/travel.png";
import meet from "../assets/meet.png";
import media1 from '../assets/media1.png';
import media2 from '../assets/media2.png';
import media3 from '../assets/media3.png';
import media4 from '../assets/media4.png';
import media5 from '../assets/media5.png';
import media6 from '../assets/media6.png';
import media7 from '../assets/media7.png';
import media8 from '../assets/media8.png';
import media9 from '../assets/media9.png';
// import GetInTouch from '../components/GetInTouch';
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
  visible: { opacity: 1, y: 0, transition: { duration: 1.2 } }
};

const bubbleFloat = {
  animate: {
    y: [0, -12, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

const services = [
  {
    img: media1,
    title: "Graphic Designing",
    desc: (
      <div className="text-left">
        Visuals that make your brand unforgettable. <br />
        - Design stunning assets <br />
        - Align with brand style <br />
        - Optimize for all platforms
      </div>
    ),
  },
  {
    img: media2,
    title: "Copywriting",
    desc: (
      <div className="text-left">
        Words that sell, engage, and resonate. <br />
        - Write clear, persuasive copy <br />
        - Match your brand voice <br />
        - Craft CTAs that convert
      </div>
    ),
  },
  {
    img: media3,
    title: "Logo Design",
    desc: (
      <div className="text-left">
        Your brand’s identity, brilliantly captured. <br />
        - Concept to final design <br />
        - Reflect brand personality <br />
        - Deliver all formats
      </div>
    ),
  },
  {
    img: media4,
    title: "Infographics Creation",
    desc: (
      <div className="text-left">
        Simplify complex info with great design. <br />
        - Visual data storytelling <br />
        - Branded infographic layouts <br />
        - Designed for easy sharing
      </div>
    ),
  },
  {
    img: media5,
    title: "Brochures, Flyers & Posters",
    desc: (
      <div className="text-left">
        Printed pieces that demand attention. <br />
        - Design print-ready layouts <br />
        - Highlight key messages <br />
        - Customize for any format
      </div>
    ),
  },
  {
    img: media6,
    title: "Developing Marketing Material",
    desc: (
      <div className="text-left">
        Tools that support your sales goals. <br />
        - Design branded assets <br />
        - Create consistent themes <br />
        - Adapt for print/digital
      </div>
    ),
  },
  {
    img: media7,
    title: "Animation & Motion Graphics",
    desc: (
      <div className="text-left">
        Bring your message to life with motion. <br />
        - Animate text & visuals <br />
        - Add branding & sound <br />
        - Create explainer videos
      </div>
    ),
  },
  {
    img: media8,
    title: "Voiceover Services",
    desc: (
      <div className="text-left">
        Professional voices to match your brand tone. <br />
        - Provide male/female voices <br />
        - Record in studio quality <br />
        - Sync with video/audio
      </div>
    ),
  },
  {
    img: media9,
    title: "Web Animation Design",
    desc: (
      <div className="text-left">
        Make your website interactive and alive. <br />
        - Animate buttons & banners <br />
        - Add visual effects <br />
        - Enhance user engagement
      </div>
    ),
  },
];


const SocialMediaManagement = () => {
  const navigate = useNavigate();
  const [activeService, setActiveService] = useState(null);
  const [isDark, setIsDark] = useState(false);

  const toggleService = (idx) => {
    setActiveService(activeService === idx ? null : idx);
  };

  return (
    <>
      <Helmet>
        <title>Virtual Assistant Social Media Management Services | Remote Marketing Support</title>
        <meta name="description" content="Grow your online presence with expert social media virtual assistants. Global Assist Inc offers remote social media management to help businesses engage and expand their audience." />
      </Helmet>
      <style>{`
        body > div > div > header { display: none !important; }
      `}</style>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
        <Header isDark={isDark} setIsDark={setIsDark} showThemeToggle={true} />
      </div>
      <div  >
        <div className={`font-roboto transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
          {/* Hero Section */}

          {/* Feature Section */}
          <section className="w-full">
            <img
              src="https://res.cloudinary.com/des5hl5nf/image/upload/v1773075782/dlxmedia-hu-5uotQH1hmfk-unsplash_njezhx.jpg"
              alt="Services Features"
              className="w-full h-auto"
            />
          </section>

          {/* Glass Morphism Card */}
          <div className="relative -mt-12 sm:-mt-16 md:-mt-24 px-4 sm:px-8 md:px-16">
            <div className={`backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border-2 md:border-[3px] ${isDark ? 'bg-gray-800/30 border-gray-700' : 'bg-white/30 border-white'}`}>
              <div className="max-w-5xl mx-auto">
                <div className="text-white mb-4 md:mb-6">
                  <p className="text-xs sm:text-sm font-medium mb-3 md:mb-4"><span className={isDark ? 'text-gray-300' : 'text-black'}>SERVICE /</span>  <span className="text-[#553982]">SOCIAL MEDIA MANAGEMENT</span></p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] bg-clip-text text-transparent">Grow your company and improve your digital marketing</h2>
                    </div>
                    <div>
                      <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-black'}`}>Global Assist Inc. is a leading 360-degree Business solution firm with offices in the USA, Canada, India, and the Philippines and branches spread globally. We identify with the importance of your work and make sure that your requirements are looked after in the best way possible.</p>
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



          {[
            {
              image: "https://www.theglobalassist.com/assets/smm1-DAQZvVNA.png",
              title: "SOCIAL MEDIA \n MANAGEMENT",
              text: "Unlocking the Potential: Harnessing Social Media Marketing for Business Growth. Dive into the world of Social Media Marketing and unleash its full potential today.",
              reverse: false,
            },
            {
              image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773077762/e_5_jw00n0.png",
              title: "Brand \n Storytelling",
              text:
                ". Social media provides a platform for businesses to tell their brand story and connect with their audience on a deeper level. By sharing behind- the - scenes content, company milestones, and employee stories, businesses can humanize their brand and foster stronger relationships with their followers.",
              reverse: true,
            },
            {
              image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773077873/e_6_pznaze.png",
              title: "Feedback and \n Iteration",
              text:
                "Social media allows businesses to receive instant feedback on their content through likes, comments, and shares. This feedback loop enables businesses to iterate and refine their content strategy based on what resonates most with their audience.",
              reverse: false,
            },
            {
              image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773158226/e_10_gs0teb.png",
              title: "Analytics and \n Optimization",
              text:
                "Social media analytics tools provide valuable data on content performance, including reach, engagement, and conversion metrics. By analyzing these metrics, businesses can optimize their content strategy to improve results over time.",
              reverse: true,
            },
            {
              image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773158226/e_9_nh8shs.png",
              title: "Visual \n Content",
              text:
                "Visual content performs exceptionally well on social media. Businesses can leverage platforms like Instagram, Pinterest, and TikTok to create and share visually appealing content, such as images, infographics, and videos, to engage their audience effectively.",
              reverse: false,
            },
          ].map(({ image, title, text, reverse }, idx) => (
            <div
              key={idx}
              className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-10 md:py-14 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 md:gap-16 items-center"
            >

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


          {/* Feedback Section with animated bubbles */}


          {/* Analytics Section */}
          {/* <motion.section
            className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={fadeUp}
          >
            <motion.div className={`p-6 text-center rounded-2xl border shadow-lg transition duration-300 ${isDark ? 'bg-gray-800 border-gray-700' : 'border-[#E5DFFB] shadow-[#E5DFFB]/70 hover:shadow-xl hover:shadow-[#CDBCF9]/60'}`} variants={fadeUp}>
              <span className="text-xs font-semibold text-[#7A4DD7] uppercase tracking-wide mb-3 inline-block bg-[#EDE9FE] px-3 py-1 rounded-full">
                Analytics
              </span>
              <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-blue-400' : 'text-[#0A0D17]'}`}>
                Analytics and Optimization
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Social media analytics tools provide valuable data on content performance, including reach, engagement, and conversion metrics. By analyzing these metrics, businesses can optimize their content strategy to improve results over time.
              </p>
            </motion.div>
            <motion.div className={`p-6 text-center rounded-2xl border shadow-lg transition duration-300 ${isDark ? 'bg-gray-800 border-gray-700' : 'border-[#E5DFFB] shadow-[#E5DFFB]/70 hover:shadow-xl hover:shadow-[#CDBCF9]/60'}`} variants={fadeUp}>
              <span className="text-xs font-semibold text-[#7A4DD7] uppercase tracking-wide mb-3 inline-block bg-[#EDE9FE] px-3 py-1 rounded-full">
                Visual
              </span>
              <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-blue-400' : 'text-[#0A0D17]'}`}>
                Visual Content
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Visual content performs exceptionally well on social media. Businesses can leverage platforms like Instagram, Pinterest, and TikTok to create and share visually appealing content, such as images, infographics, and videos, to engage their audience effectively.
              </p>
            </motion.div>
          </motion.section> */}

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
    </>
  );
}

export default SocialMediaManagement;