import React from "react";
import photoji from "../assets/photoji.jpg";
import ceo2 from "../assets/ceo-2.jpeg";
import awar1 from "../assets/awar-1.jpeg";

const Achievements = () => {
  return (
    <section className="py-12 px-6 md:px-16 lg:px-24 bg-white">
      <div className="text-center max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-4xl md:text-7xl mb-12">
          <span className="gradient-shine">Our Achievements</span>
        </h2>

        {/* Centered Image Container with Enhanced Interactivity */}
        <div className="flex justify-center">
          <a
            href="https://digitaljournal.com/pr/news/revupmarketer/global-assist-transforms-solo-venture-1269477098.html"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-2xl transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
          >
            {/* Overlay with Link Indicator */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 rounded-2xl">
              <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-lg font-semibold mb-1">Read Full Story</p>
                <p className="text-sm opacity-90 flex items-center gap-2">
                  Digital Journal
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </p>
              </div>
            </div>

            {/* Image with Border Animation */}
            <div className="relative border-4 border-white rounded-2xl overflow-hidden">
              <div className="absolute inset-0 rounded-2xl ring-4 ring-blue-500/0 group-hover:ring-blue-500/50 transition-all duration-300"></div>
              <img
                src={photoji}
                alt="Our Achievement"
                className="max-w-full h-auto transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </a>
        </div>

        {/* Subtle Link Hint */}
        <p className="mt-6 text-gray-500 text-sm animate-pulse">
          Click to read the full article
        </p>

        <div>
          {/* Second Row - Two Images */}
          <div className="flex justify-center gap-6 mt-8">
            <a
              href="https://digitaljournal.com/pr/news/revupmarketer/global-assist-transforms-solo-venture-1269477098.html"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-2xl transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl w-1/2"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 rounded-2xl">
                <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-lg font-semibold mb-1">Read Full Story</p>
                  <p className="text-sm opacity-90 flex items-center gap-2">
                    Digital Journal
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </p>
                </div>
              </div>
              <div className="relative border-4 border-white rounded-2xl overflow-hidden">
                <div className="absolute inset-0 rounded-2xl ring-4 ring-blue-500/0 group-hover:ring-blue-500/50 transition-all duration-300"></div>
                <img src={awar1} alt="Digital Journal Feature" className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700 ease-out" />
              </div>
            </a>

            <a
              href="https://ceotimesmag.com/business/laimina-methuselha-building-global-businesses-empowering-women-creating-impact-beyond-borders/?fbclid=PARlRTSAQVWkBleHRuA2FlbQIxMABzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAacMORNDdaVM5dEj-UKMDM70MTX0NuxFw_F4dRyfWmUJq5pONLnQjlm2-s3GoQ_aem_A5pbb_53GsTykAgxlSTjnw"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-2xl transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl w-1/2"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 rounded-2xl">
                <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-lg font-semibold mb-1">Read Full Story</p>
                  <p className="text-sm opacity-90 flex items-center gap-2">
                    CEO Times Magazine
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </p>
                </div>
              </div>
              <div className="relative border-4 border-white rounded-2xl overflow-hidden">
                <div className="absolute inset-0 rounded-2xl ring-4 ring-purple-500/0 group-hover:ring-purple-500/50 transition-all duration-300"></div>
                <img src={ceo2} alt="CEO Times Magazine Feature" className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700 ease-out" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;