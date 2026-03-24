import React from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import HelloSection from "../components/HelloSection";

/* 🔹 Service Images */
import adminHero from "../assets/adminHero.png";
import vmabg from "../assets/vmabg.png";
import ve1 from "../assets/ve1.png";
import bookkeepinghero from "../assets/bookkeepinghero.png";
import smm1 from "../assets/smm1.png";
import lg4 from "../assets/lg4.png";
import dm4 from "../assets/dm4.png";
import getStarted from "../assets/get-started.png";
import crm1 from "../assets/crm1.png";
import bd2 from "../assets/bd2.png";
import callHero from "../assets/callHero.png";
import servicesFeature from "../assets/servicesFeature.png";
import ser1 from "../assets/ser-1.png";
import ser2 from "../assets/serv-2.png";
import ser3 from "../assets/ser-3.png";
import ser4 from "../assets/ser-4.png";
import card1 from "../assets/card-1.png";
import card2 from "../assets/card-2.png";
import card4 from "../assets/card-4.png";
import card5 from "../assets/card-5.png";
import card6 from "../assets/card-6.png";
import card7 from "../assets/card-7.png";
import card8 from "../assets/card-8.png";
import card9 from "../assets/card-9.png";
import card10 from "../assets/card-10.png";
import card11 from "../assets/card-11.png";
import card12 from "../assets/card-12.png";

const cardData = [
    {
        image: card1,
        heading: "Social Media Management",
        description: "We grow your presence, engagement & brand identity."
    },
    {
        image: card2,
        heading: "Graphics, Video & Content Creation",
        description: "Visuals that inspire, inform & convert."
    },
    {
        image: card4,
        heading: "Facebook Marketplace",
        description: "Sell more through a highly active platform."
    },
    {
        image: card4,
        heading: "Instagram Business",
        description: "Turn your feed into a sales funnel."
    },
    {
        image: card5,
        heading: "Social Media Advertising",
        description: "Targeted ads that drive real ROI."
    },
    {
        image: card6,
        heading: "Influencer Outreach & Collaboration",
        description: "Partner with the voices your audience trusts."
    },
    {
        image: card7,
        heading: "SEO",
        description: "Rank higher, get found faster."
    },
    {
        image: card8,
        heading: "Email Marketing",
        description: "Engaging emails that convert and retain."
    },
    {
        image: card9,
        heading: "Automations",
        description: "Let marketing work while you sleep."
    },
    {
        image: card10,
        heading: "Paid Ads (Google Ads, PPC)",
        description: "Maximize traffic, leads & sales."
    },
    {
        image: card11,
        heading: "Lead Magnets",
        description: "Attract leads with irresistible offers."
    },
    {
        image: card12,
        heading: "Landing Pages",
        description: "High-converting pages made to sell."
    },
];




export default function ServicesNew() {

    return (
        <div className="font-['Roboto'] text-[#0A0D17]">
            <Helmet>
                <title>Our Services | Digital Marketing & More | Global Assist Inc</title>
                <meta name="description" content="Explore Global Assist Inc's full range of digital marketing services including SEO, social media, paid ads, content creation, and more to grow your business." />
            </Helmet>



            {/* Feature Section */}
            <section className="w-full">
                <img
                    src={servicesFeature}
                    alt="Services Features"
                    className="w-full h-auto"
                />
            </section>

            {/* Glass Morphism Card */}
            <div className="relative -mt-24 px-16">
                <div className="backdrop-blur-sm bg-white/30 rounded-2xl p-8 border-[3px] border-white">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-white mb-6">
                            <p className="text-sm font-medium mb-4"><span className="text-black">SERVICE /</span>  <span className="text-[#553982]">DIGITAL MARKETING</span></p>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <h2 className="text-4xl font-bold bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] bg-clip-text text-transparent">Grow your company and improve your digital marketing</h2>
                                </div>
                                <div>
                                    <p className="text-sm leading-relaxed text-black">Global Assist Inc. is a leading 360-degree Business solution firm with offices in the USA, Canada, India, and the Philippines and branches spread globally. We identify with the importance of your work and make sure that your requirements are looked after in the best way possible.</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <button className="w-32 h-32 rounded-full bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] border-2 border-white flex items-center justify-center text-white font-semibold text-sm hover:opacity-90 transition-all">
                                Talk with our Experts
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Strategic Insights Section */}
            <section className="py-16 px-16">
                <div className="max-w-6xl mx-auto grid grid-cols-2 gap-12 items-center">
                    <div className="bg-white rounded-2xl p-8 shadow-xl">
                        <h2 className="text-4xl font-bold mb-6 text-[#553982]">STRATEGIC INSIGHTS</h2>
                        <p className="text-lg leading-relaxed">Gain valuable insights into your target audience and market trends with our data-driven approach. We leverage cutting-edge analytics tools to inform every aspect of your digital marketing strategy, ensuring maximum impact and ROI.</p>
                    </div>
                    <div>
                        <img src={ser1} alt="Strategic Insights" className="w-full h-auto rounded-lg" />
                    </div>
                </div>
            </section>

            {/* Second Section - Reversed */}
            <section className="py-16 px-16">
                <div className="max-w-6xl mx-auto grid grid-cols-2 gap-12 items-center">
                    <div>
                        <img src={ser2} alt="Strategic Insights" className="w-full h-auto rounded-lg" />
                    </div>
                    <div className="bg-white rounded-2xl p-8 shadow-xl">
                        <h2 className="text-4xl font-bold mb-6 text-[#553982]">STRATEGIC INSIGHTS</h2>
                        <p className="text-lg leading-relaxed">Gain valuable insights into your target audience and market trends with our data-driven approach. We leverage cutting-edge analytics tools to inform every aspect of your digital marketing strategy, ensuring maximum impact and ROI.</p>
                    </div>
                </div>
            </section>

            {/* Strategic Insights Section */}
            <section className="py-16 px-16">
                <div className="max-w-6xl mx-auto grid grid-cols-2 gap-12 items-center">
                    <div className="bg-white rounded-2xl p-8 shadow-xl">
                        <h2 className="text-4xl font-bold mb-6 text-[#553982]">STRATEGIC INSIGHTS</h2>
                        <p className="text-lg leading-relaxed">Gain valuable insights into your target audience and market trends with our data-driven approach. We leverage cutting-edge analytics tools to inform every aspect of your digital marketing strategy, ensuring maximum impact and ROI.</p>
                    </div>
                    <div>
                        <img src={ser3} alt="Strategic Insights" className="w-full h-auto rounded-lg" />
                    </div>
                </div>
            </section>

            {/* Second Section - Reversed */}
            <section className="py-16 px-16">
                <div className="max-w-6xl mx-auto grid grid-cols-2 gap-12 items-center">
                    <div>
                        <img src={ser4} alt="Strategic Insights" className="w-full h-auto rounded-lg" />
                    </div>
                    <div className="bg-white rounded-2xl p-8 shadow-xl">
                        <h2 className="text-4xl font-bold mb-6 text-[#553982]">STRATEGIC INSIGHTS</h2>
                        <p className="text-lg leading-relaxed">Gain valuable insights into your target audience and market trends with our data-driven approach. We leverage cutting-edge analytics tools to inform every aspect of your digital marketing strategy, ensuring maximum impact and ROI.</p>
                    </div>
                </div>
            </section>

            {/* Growth Section */}
            <section className="py-16 px-16">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-5xl font-medium text-center mb-12 bg-gradient-to-r from-[#0EC8EB] via-[#548EC1] via-[#8F5D9E] to-[#CA2C7B] bg-clip-text text-transparent">
                        WE MAKE GROWTH GO VIRAL
                    </h2>
                    <div className="grid grid-cols-2 gap-12">
                        <div>
                            <p className="text-xl font-semibold">We craft data-driven digital marketing strategies that bring your brand to life online.</p>
                        </div>
                        <div>
                            <p className="text-lg leading-relaxed">From SEO and paid ads to social media, content, and funnels—our campaigns are designed to grow your visibility and boost conversions. We don't just get you clicks; we bring you qualified leads. Whether you're launching or scaling, we're your creative and analytical partner in digital dominance. Results? We deliver them. Consistently.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Three Cards Section */}
            <section className="py-16 px-16">
                <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8">
                    {cardData.map((card, index) => (
                        <div key={index} className="bg-white rounded-2xl p-6 ">
                            <div className="w-full aspect-square mb-4 overflow-hidden rounded-lg">
                                <img src={card.image} alt={card.heading} className="w-full h-full object-cover" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-[#553982]">{card.heading}</h3>
                            <p className="text-sm leading-relaxed">{card.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ✅ Child Service Pages Render Here */}
            <Outlet />

            <HelloSection />
        </div>
    );
}
