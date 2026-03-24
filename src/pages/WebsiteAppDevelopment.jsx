import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Header from "../components/Header";
import HelloSection from "../components/HelloSection";
import heroLaptop from "../assets/hero-laptop.png";
import heroPhone from "../assets/heroPhone.png";
import whyChoose from "../assets/why-choose.png";
import process from "../assets/process.png";
import portfolio from "../assets/portfolio.png";
import getStarted from "../assets/get-started.png";
import smm2 from "../assets/website1.png";
import smm3 from "../assets/website2.png";
import smm4 from "../assets/website3.png";
import smm5 from "../assets/website4.png";
import GetInTouch from "../components/GetInTouch";
import bgLines from "../assets/bg-lines.png";
import web1 from "../assets/web1.png";
import web2 from "../assets/web2.png";
import web3 from "../assets/web3.png";
import web4 from "../assets/web4.png";
import web5 from "../assets/web5.png";
import web6 from "../assets/web6.png";
import web7 from "../assets/web7.png";
import web8 from "../assets/web8.png";
import web9 from "../assets/web9.png";
import servicesFeature from "../assets/servicesFeature.png";


const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};

// Animation wrapper
const FadeInSection = ({ children }) => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.15 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{ duration: 1.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const WebsiteAppDevelopment = () => {
  const [isDark, setIsDark] = useState(false);
  const [activeService, setActiveService] = useState(null);

  const toggleService = (idx) => {
    setActiveService(activeService === idx ? null : idx);
  };

  const services = [
    {
      img: web1,
      title: "Website Maintenance",
      desc: (
        <div className="text-left">
          Keep your site secure, smooth, and updated. <br />
          - Monitor & fix bugs <br />
          - Update plugins/themes <br />
          - Perform regular backups
        </div>
      ),
    },
    {
      img: web2,
      title: "Redesigning Website",
      desc: (
        <div className="text-left">
          Modern design with conversion in mind. <br />
          - Revamp outdated UI/UX <br />
          - Align with brand identity <br />
          - Improve user navigation
        </div>
      ),
    },
    {
      img: web3,
      title: "Content Update & Optimization",
      desc: (
        <div className="text-left">
          Keep your site fresh and search-ready. <br />
          - Update outdated info <br />
          - Improve keyword placement <br />
          - Optimize readability & flow
        </div>
      ),
    },
    {
      img: web4,
      title: "Blog Writing",
      desc: (
        <div className="text-left">
          Drive traffic with valuable content. <br />
          - Write SEO-optimized blogs <br />
          - Target audience-specific topics <br />
          - Maintain brand tone & voice
        </div>
      ),
    },
    {
      img: web5,
      title: "Product Listings",
      desc: (
        <div className="text-left">
          Showcase your offerings effectively. <br />
          - Add/update product details <br />
          - Optimize titles & descriptions <br />
          - Upload images & pricing
        </div>
      ),
    },
    {
      img: web6,
      title: "E-Commerce Integration & Optimization",
      desc: (
        <div className="text-left">
          Boost store performance & user flow. <br />
          - Connect payment gateways <br />
          - Improve checkout experience <br />
          - Sync inventory & logistics
        </div>
      ),
    },
    {
      img: web7,
      title: "Content Management System (CMS)",
      desc: (
        <div className="text-left">
          Manage content without the tech hassle. <br />
          - Set up or update CMS <br />
          - Organize site structure <br />
          - Provide content access control
        </div>
      ),
    },
    {
      img: web8,
      title: "SEO Optimization",
      desc: (
        <div className="text-left">
          Make your site Google's favorite. <br />
          - Fix on-page SEO issues <br />
          - Improve metadata & tags <br />
          - Speed up load times
        </div>
      ),
    },
    {
      img: web9,
      title: "Custom Web Development",
      desc: (
        <div className="text-left">
          Tailored features to match your vision. <br />
          - Build unique site elements <br />
          - Add custom functionality <br />
          - Ensure mobile responsiveness
        </div>
      ),
    },
  ];

  return (
    <>
      <Helmet>
        <title>Website & App Development Services | Global Assist</title>
        <meta name="description" content="Professional website and app development services. Global Assist creates digital experiences that inspire and drive results." />
      </Helmet>
      <style>{`
        body > div > div > header { display: none !important; }
      `}</style>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
        <Header isDark={isDark} setIsDark={setIsDark} showThemeToggle={true} />
      </div>
      <div className={`font-roboto text-[#0f0e1b] transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-[#222]'}`}>


        {/* Feature Section */}
        <section className="w-full">
          <img
            src="https://res.cloudinary.com/des5hl5nf/image/upload/v1773076477/pexels-pixabay-39559_ohkpu8.jpg"
            alt="Services Features"
            className="w-full h-auto"
          />
        </section>

        {/* Glass Morphism Card */}
        <div className="relative -mt-12 sm:-mt-16 md:-mt-24 px-4 sm:px-8 md:px-16">
          <div className={`backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border-2 md:border-[3px] ${isDark ? 'bg-gray-800/30 border-gray-700' : 'bg-white/30 border-white'}`}>
            <div className="max-w-5xl mx-auto">
              <div className="text-white mb-4 md:mb-6">
                <p className="text-xs sm:text-sm font-medium mb-3 md:mb-4"><span className={isDark ? 'text-gray-300' : 'text-black'}>SERVICE /</span>  <span className="text-[#553982]"> Expert Website Development Services</span></p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] bg-clip-text text-transparent"> Crafting
                      Digital Experiences
                      That Inspire</h2>
                  </div>
                  <div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-black'}`}>In today's digital age, businesses rely on meticulously crafted websites to excel. At Global Assist, we provide tailored development services for your success.</p>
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

        {/* WHY CHOOSE US */}
        <FadeInSection>
          <section className={`px-4 sm:px-6 py-12 sm:py-16 md:py-20 max-w-[1280px] mx-auto font-['Roboto'] ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-[#0f0e1b]'}`}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
              <div className="md:w-1/2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 leading-snug">
                  WHY CHOOSE OUR WEBSITE <br className="hidden sm:block" /> DEVELOPMENT SERVICES?
                </h2>
                <p className={`mb-4 text-sm sm:text-base md:text-[17px] leading-relaxed ${isDark ? 'text-gray-400' : 'text-[#797979]'}`}>
                  Discovering the right partner for website development is pivotal, and here's why our services stand out:
                </p>
                <ul className={`list-disc pl-5 space-y-2 text-sm sm:text-base md:text-[17px] leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
                  <li><strong>Customized Solutions:</strong> Tailored website development aligns with your brand identity and business goals for a website that reflects your vision.</li>
                  <li><strong>Responsive Design:</strong> Our websites adapt seamlessly across all devices, boosting user experience and search engine rankings.</li>
                  <li><strong>SEO-Friendly:</strong> Optimized websites ensure better visibility online, following SEO best practices for higher rankings.</li>
                  <li><strong>E-Commerce:</strong>We integrate secure, user-friendly online stores, streamlining the buying process for a seamless shopping experience.</li>
                </ul>
              </div>
              <div className="md:w-1/2 flex justify-center">
                <img src={whyChoose} alt="Why Choose Us" className="w-full max-w-[550px]" />
              </div>
            </div>
          </section>
        </FadeInSection>

        {/* DEVELOPMENT PROCESS */}
        <FadeInSection>
          <section className={`py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-[1280px] mx-auto font-['Roboto'] ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-[#0f0e1b]'}`}>
            <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-6 sm:gap-8">
              <div className="md:w-1/2 flex justify-center">
                <img src={process} alt="Process" className="w-full max-w-[450px]" />
              </div>
              <div className="md:w-1/2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 leading-snug">
                  OUR WEBSITE DEVELOPMENT <br className="hidden sm:block" /> PROCESS
                </h2>
                <p className={`mb-4 text-sm sm:text-base md:text-[17px] leading-relaxed ${isDark ? 'text-gray-400' : 'text-[#797979]'}`}>
                  Our website development process is transparent, efficient, and collaborative, ensuring that your website is delivered on time and within budget. Here is an overview of our website development process:
                </p>
                <ul className={`list-disc pl-5 space-y-2 text-sm sm:text-base md:text-[17px] leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
                  <li><strong>Discovery:</strong> We delve into your objectives, audience, and preferences, conducting thorough research to craft a website strategy aligned with your goals.</li>
                  <li><strong>Design & Development:</strong> Our designers craft mockups while developers build your website with cutting-edge tech, prioritizing speed, security, scalability.</li>
                  <li><strong>Testing:</strong> Before launch, we rigorously test your site for functionality, responsiveness, and performance optimization. We ensure compatibility across browsers/devices, test forms, links, and navigation.</li>
                  <li><strong>Launch:</strong> Upon your approval, we deploy your site to the live server. Count on our support for smooth performance, maintenance, and training for independent website management.</li>
                </ul>
              </div>
            </div>
          </section>
        </FadeInSection>

        {/* PORTFOLIO */}
        <FadeInSection>
          <section className={`py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-[1280px] mx-auto font-['Roboto'] ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-[#0f0e1b]'}`}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
              <div className="md:w-1/2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 leading-snug">
                  OUR WEBSITE DEVELOPMENT <br className="hidden sm:block" /> SERVICES PORTFOLIO
                </h2>
                <p className={`mb-4 text-sm sm:text-base md:text-[17px] leading-relaxed ${isDark ? 'text-gray-400' : 'text-[#797979]'}`}>
                  Over the years, we've partnered with diverse industries, crafting impactful websites that boost online presence. Here are some standout projects:
                </p>
                <ul className={`list-disc pl-5 space-y-2 text-sm sm:text-base md:text-[17px] leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
                  <li><strong>Fashion Brand E-Commerce:</strong>Our visually stunning site integrates secure payments, offering easy browsing and purchasing.</li>
                  <li><strong>Consulting Firm Redesign:</strong>We revamped a dated site with a professional design, enhancing UX and service display.</li>
                  <li><strong>Restaurant Website:</strong>Our responsive design includes menus, reservations, and social integration for seamless access and ordering.</li>
                  <li><strong>Portfolio Showcase:</strong>We created a sleek showcase of our projects, highlighting diverse design and functionality expertise.</li>
                </ul>
              </div>
              <div className="md:w-1/2 flex justify-center">
                <img src={portfolio} alt="Portfolio" className="w-full max-w-[500px]" />
              </div>
            </div>
          </section>
        </FadeInSection>

        {/* GET STARTED */}
        <FadeInSection>
          <section className={`py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-[1280px] mx-auto font-['Roboto'] ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-[#0f0e1b]'}`}>
            <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-6 sm:gap-8">
              <div className="md:w-1/2 flex justify-center">
                <img src={getStarted} alt="Get Started" className="w-full max-w-[600px]" />
              </div>
              <div className="md:w-1/2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 leading-snug">
                  GET STARTED WITH OUR <br className="hidden sm:block" /> WEBSITE DEVELOPMENT SERVICES
                </h2>
                <p className={`text-sm sm:text-base md:text-[17px] leading-relaxed ${isDark ? 'text-gray-400' : 'text-[#797979]'}`}>
                  In conclusion, investing in professional website development services is essential for businesses looking to establish a strong online presence and attract more customers. At Global assist, we are committed to delivering high-quality websites that not only meet but exceed your expectations. Our customized solutions, responsive design, SEO optimization, e-commerce integration, and content management systems ensure that your website stands out from the competition.
                  <br /><br />Contact us today to get started on your website development project and take your online presence to the next level. Our experienced team will work closely with you to understand your requirements and deliver a website that not only looks great but also helps you achieve your business goals. Let us be your partner in creating a powerful online presence that drives results.
                </p>
              </div>
            </div>
          </section>
        </FadeInSection>

        <FadeInSection>
          <section className={`px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-14 md:py-16 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
            {/* Heading */}
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
                <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  We transform outdated, slow, or underperforming websites into<br className="hidden md:block" />modern, high-converting digital experiences.
                </span>
              </h2>
            </div>

            {/* Intro text */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-52 mb-8 sm:mb-10 md:mb-12">
              <p className={`text-base sm:text-lg font-semibold leading-relaxed ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                From live chat to helpdesk management, we handle every query with professionalism and empathy.
              </p>
              <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                From redesign and mobile optimization to SEO, integrations, and maintenance—we ensure your site works beautifully, looks sharp, and drives results.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {services.map((service, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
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
                      className={`absolute inset-0 bg-black/70 flex flex-col items-start justify-center text-white p-3 sm:p-4 transition-all duration-500 md:opacity-0 md:transform md:-translate-x-full md:group-hover:opacity-100 md:group-hover:translate-x-0 ${activeService === idx ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'}`}
                    >
                      <p className="text-sm sm:text-base text-left">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                  <h3 className={`mt-3 sm:mt-4 font-semibold text-base sm:text-lg ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{service.title}</h3>
                </div>
              ))}
            </div>
          </section>
        </FadeInSection>

        <HelloSection isDark={isDark} />

        <div className="mt-24" />
      </div>
    </>
  );
};

export default WebsiteAppDevelopment;
