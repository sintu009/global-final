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
import renova from "../assets/renova.jpeg";


/* 🔹 Services Data */
const services = [
  {
    title: "Administrative Executive Support",
    path: "administrative-executive",
    image: adminHero,
  },
  {
    title: "Medical Virtual Assistance",
    path: "medical-virtual-assistance",
    image: vmabg,
  },
  {
    title: "Video Editing",
    path: "https://gacreative.theglobalassist.com/",
    image: ve1,
  },
  {
    title: "Accounting & Bookkeeping",
    path: "accounting-bookkeeping",
    image: bookkeepinghero,
  },
  {
    title: "Social Media Management",
    path: "social-media-management",
    image: smm1,
  },
  {
    title: "Leads Generation",
    path: "leads-generation",
    image: lg4,
  },
  {
    title: "Digital Marketing",
    path: "digital-marketing",
    image: dm4,
  },
  {
    title: "Website & App Development",
    path: "website-app-development",
    image: getStarted,
  },
  {
    title: "Customized CRM Software",
    path: "customized-crm-software",
    image: crm1,
  },
  {
    title: "Business Development",
    path: "business-development",
    image: bd2,
  },
  {
    title: "Call Center Support",
    path: "call-center-support",
    image: callHero,
  },
  {
    title: "Renovation",
    path: "https://renovaconnect.theglobalassist.com/",
    image: renova,
  },
];

export default function Services() {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);
  const isServicesRoot = segments.length === 1;
  const isMedicalVA = segments.includes('medical-virtual-assistance');
  const isAdminExec = segments.includes('administrative-executive');
  const isSocialMedia = segments.includes('social-media-management');
  const isBusinessDev = segments.includes('business-development');
  const isWebsiteApp = segments.includes('website-app-development');
  const isCustomCRM = segments.includes('customized-crm-software');
  const isAccounting = segments.includes('accounting-bookkeeping');
  const isCallCenter = segments.includes('call-center-support');
  const isDigitalMarketing = segments.includes('digital-marketing');
  const isLeadsGen = segments.includes('leads-generation');

  const currentService =
    segments.length > 1
      ? services.find((s) => s.path === segments[1])
      : null;

  return (
    <div className="font-['Roboto'] text-[#0A0D17]">
      <Helmet>
        <title>
          {currentService
            ? `${currentService.title} | Global Assist`
            : "Our Services | Global Assist"}
        </title>
        <meta
          name="description"
          content="Explore all services offered by Global Assist including administrative support, marketing, development, and customer support."
        />
      </Helmet>

      {/* ✅ Services Grid (ONLY on /services) */}
      {isServicesRoot && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-20">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-5xl font-extrabold">
              <span className="gradient-shine">Our Services</span>
            </h1>
            <p className="text-gray-600 mt-3">
              Browse the services we provide and click any card to learn more.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {services.map((s) => (
              <Link
                to={`/services/${s.path}`}
                key={s.path}
                className="block p-6 rounded-xl border border-gray-100 hover:shadow-lg transition bg-white"
              >
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />

                <h3 className="font-semibold text-lg text-gray-800">
                  {s.title}
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Learn more about {s.title} and how Global Assist can help your
                  business.
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ✅ Child Service Pages Render Here */}
      <Outlet context={{ isMedicalVA }} />

      {!isMedicalVA && !isAdminExec && !isSocialMedia && !isBusinessDev && !isWebsiteApp && !isCustomCRM && !isAccounting && !isCallCenter && !isDigitalMarketing && !isLeadsGen && <HelloSection />}
    </div>
  );
}
