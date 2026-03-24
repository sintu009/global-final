import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Header from "../components/Header";
import HelloSection from "../components/HelloSection";
import heroImage from "../assets/bookkeepinghero.png";
import complianceImg from "../assets/compliance.png";
import financialAnalysisImg from "../assets/financial-analysis.png";
import financingImg from "../assets/financing.png";
import decisionMakingImg from "../assets/decision-making.png";

import finance1 from "../assets/finance1.png";
import finance2 from "../assets/finance2.png";
import finance3 from "../assets/finance3.png";
import finance4 from "../assets/finance4.png";
import finance5 from "../assets/finance5.png";
import finance6 from "../assets/finance6.png";
import finance7 from "../assets/finance7.png";
import finance8 from "../assets/finance8.png";
import finance9 from "../assets/finance9.png";
import servicesFeature from "../assets/servicesFeature.png";




const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2 } },
};
const fadeFrom = (direction) => ({
  hidden: { opacity: 0, x: direction === "left" ? -60 : 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
});

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};


export default function AccountingBookkeeping() {
  const [isDark, setIsDark] = useState(false);
  const [activeService, setActiveService] = useState(null);

  const toggleService = (idx) => {
    setActiveService(activeService === idx ? null : idx);
  };

  const services = [
    {
      img: finance1,
      title: "Bookkeeping",
      desc: (
        <div className="text-left">
          Stay organized with up-to-date records <br />
          - Record daily transactions <br />
          - Maintain ledgers & journals <br />
          - Categorize expenses & income
        </div>
      ),
    },
    {
      img: finance2,
      title: "Financial Reporting",
      desc: (
        <div className="text-left">
          Get a clear picture of your finances <br />
          - Generate monthly reports <br />
          - Share performance insights <br />
          - Create custom financial summaries
        </div>
      ),
    },
    {
      img: finance3,
      title: "Invoices Management",
      desc: (
        <div className="text-left">
          Ensure timely billing and payments <br />
          - Create & send invoices <br />
          - Track paid/unpaid bills <br />
          - Follow up on payments
        </div>
      ),
    },
    {
      img: finance4,
      title: "Bank Reconciliation",
      desc: (
        <div className="text-left">
          Align your books with your bank <br />
          - Match transactions <br />
          - Resolve discrepancies <br />
          - Maintain financial accuracy
        </div>
      ),
    },
    {
      img: finance5,
      title: "Profit & Loss Statements",
      desc: (
        <div className="text-left">
          Understand what's driving profit <br />
          - Compile revenue & costs <br />
          - Analyze net gains/losses <br />
          - Deliver easy-to-read reports
        </div>
      ),
    },
    {
      img: finance6,
      title: "Financial Forecasting",
      desc: (
        <div className="text-left">
          Plan your growth with confidence <br />
          - Predict future cash flow <br />
          - Analyze revenue trends <br />
          - Guide strategic decisions
        </div>
      ),
    },
    {
      img: finance7,
      title: "Payroll Processing",
      desc: (
        <div className="text-left">
          Pay your team on time, every time <br />
          - Calculate wages & taxes <br />
          - Process direct deposits <br />
          - Handle deductions & compliance
        </div>
      ),
    },
    {
      img: finance8,
      title: "Tax Filing",
      desc: (
        <div className="text-left">
          Stay compliant and stress-free <br />
          - Prepare necessary forms <br />
          - File federal/state returns <br />
          - Maximize deductions legally
        </div>
      ),
    },
    {
      img: finance9,
      title: "Budgeting & Financial Planning",
      desc: (
        <div className="text-left">
          Control your spending, grow with purpose <br />
          - Set financial goals <br />
          - Build actionable budgets <br />
          - Monitor plan vs. actuals
        </div>
      ),
    },
  ];

  return (
    <>
      <Helmet>
        <title>Virtual Assistant Bookkeeping Services | Online Accounting Support</title>
        <meta name="description" content="Streamline your finances with affordable bookkeeping virtual assistants. Global Assist Inc provides reliable online accounting support for businesses of all sizes." />
      </Helmet>
      <style>{`
        body > div > div > header { display: none !important; }
      `}</style>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
        <Header isDark={isDark} setIsDark={setIsDark} showThemeToggle={true} />
      </div>
      <div className={`transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-[#222]'}`}>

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
                <p className="text-xs sm:text-sm font-medium mb-3 md:mb-4"><span className={isDark ? 'text-gray-300' : 'text-black'}>SERVICE /</span>  <span className="text-[#553982]">ACCOUNTING & BOOKKEEPING</span></p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] bg-clip-text text-transparent">Foundational Pillars of
                      Financial Management:
                      Accounting and
                      Bookkeeping</h2>
                  </div>
                  <div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-black'}`}>Achieve Financial Mastery: Optimize Your Business with Professional Accounting and Bookkeeping Services. Contact Us for Expert Guidance.a</p>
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
            image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773161864/e_16_nwagit.png",
            title: " Compliance and \n Risk Management",
            text: "Proper accounting and bookkeeping practices ensure compliance with regulatory requirements and financial reporting standards. By accurately documenting financial transactions and maintaining records, businesses minimize the risk of audits, penalties, and legal issues, enhancing overall risk management.",
            reverse: false,
          },
          {
            image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773161864/e_18_zoz5at.png",
            title: "Improved Financial \n Analysis",
            text:
              "Accounting and bookkeeping data enable businesses to conduct comprehensive financial analysis. By analysing key performance indicators (KPIs), financial ratios, and trends over time, businesses gain insights into profitability, liquidity, and operational efficiency, identifying areas for improvement and optimization.",
            reverse: true,
          },
          {
            image: "https://res.cloudinary.com/des5hl5nf/image/upload/v1773161864/e_17_xwosb8.png",
            title: "Facilitation of \n Financing",
            text:
              "Well-maintained financial records enhance a business's credibility and transparency, making it easier to secure financing from lenders, investors, or financial institutions. Banks and investors often require detailed financial statements and records as part of the due diligence process when considering financing opportunities.",
            reverse: false,
          },
          {
            image: " https://res.cloudinary.com/des5hl5nf/image/upload/v1773161865/e_19_olskv7.png",
            title: "Enhanced Decision \nMaking",
            text:
              "Timely access to accurate financial information allows businesses to make informed decisions quickly. Whether evaluating investment opportunities, pricing strategies, or expansion plans, management can rely on accounting and bookkeeping data to assess risks, weigh alternatives, and make strategic decisions that drive business growth.",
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

        <section className={`py-18 mx-auto font-sans overflow-x-hidden ${isDark ? 'bg-gray-900' : 'bg-white'}`}>



          <div className="mt-24" />



          <div className="mt-24" />

          <motion.section
            className={`px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-14 md:py-16 ${isDark ? 'bg-gray-900' : 'bg-white'}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={fadeIn}
          >
            {/* Heading */}
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
                <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Smart accounting. Stronger business.
                </span>
              </h2>
            </div>

            {/* Intro text */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-52 mb-8 sm:mb-10 md:mb-12">
              <p className={`text-base sm:text-lg font-semibold leading-relaxed ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                Precision-driven finance support for smarter business decisions. We handle the numbers so you can focus on growth.
              </p>
              <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                From daily bookkeeping and payroll to forecasting and compliance, our financial experts bring clarity, accuracy, and structure to your operations—helping you stay compliant, profitable, and prepared.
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
                  variants={fadeIn}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="relative group rounded-xl overflow-hidden shadow-md cursor-pointer w-full"
                    onClick={() => toggleService(idx)}>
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

          <HelloSection isDark={isDark} />

          <div className="mt-24" />
        </section>
      </div>
    </>
  );
}
