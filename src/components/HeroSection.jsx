import React, { useState, useEffect } from "react";
import FormPopup from "./FormPopup";
import { useNavigate } from "react-router-dom";


export default function HeroSection() {
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();


  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header role="banner" aria-labelledby="hero-heading" className="relative min-h-[80vh] overflow-hidden">
      {/* ✅ Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/assets/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div
        className={`relative z-10 min-h-[80vh] flex items-center justify-center text-center text-black px-4 transition-all duration-300 ${showPopup ? "blur-sm" : ""
          }`}
      >
        <div className="space-y-4 max-w-3xl">
          <p className="uppercase text-sm tracking-widest text-gray-700">One Stop Shop</p>
          <h1 id="hero-heading" className="text-3xl md:text-5xl font-semibold leading-snug text-black">
            Accomplish More. Juggle Less.
            <br />
            Streamline your operations with expert virtual assistants and digital services.
          </h1>
          <p className="text-base md:text-lg text-gray-800">
            Trusted specialists in accounting & bookkeeping, digital marketing, CRM and more —
            helping businesses scale efficiently.
          </p>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigate("/contact");
            }}
            aria-label="Contact Global Assist — get a free consultation"
            className="inline-block mt-4 bg-purple-800 text-white px-6 py-2 rounded-md text-sm hover:bg-purple-900 transition"
          >
            Explore services
          </a>
        </div>
      </div>

      {/* Structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Global Assist",
            "url": window?.location?.origin || "/",
            "logo": `${window?.location?.origin || ""}/assets/logos/logo.png`,
            "sameAs": [],
            "description": "Virtual assistance, bookkeeping, digital marketing, CRM and business support services to help companies scale."
          })
        }}
      />

      {/* Fallback for users without JS or unsupported video */}
      <noscript>
        <div className="absolute inset-0 w-full h-full z-0">
          <img src="/assets/hero-poster.jpg" alt="Global Assist - virtual assistants and digital services" loading="lazy" className="w-full h-full object-cover" />
        </div>
      </noscript>

      {/* ✅ Popup */}
      {showPopup && <FormPopup onClose={() => setShowPopup(false)} />}
    </header>
  );
}
