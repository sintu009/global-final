import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import Header from "./Header";

const ServicePageWrapper = ({ title, description, children }) => {
  const [isDark, setIsDark] = useState(false);

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Helmet>
      <style>{`
        body > div > div > header { display: none !important; }
      `}</style>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
        <Header isDark={isDark} setIsDark={setIsDark} showThemeToggle={true} />
      </div>
      <div style={{ paddingTop: '80px' }}>
        {children(isDark)}
      </div>
    </>
  );
};

export default ServicePageWrapper;
