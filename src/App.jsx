import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Breadcrumbs from "./components/Breadcrumbs";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop"; // ✅ Added scroll restoration

import FooterNew from "./components/FooterNew";

import HomePage from "./components/HomePage";
import Contact from "./components/Contact";
import Error404 from "./components/Error404";
import AboutPage from "./pages/AboutPage";
import HowItWorks from "./components/HowItWorks";
import FAQ from "./components/FAQ";
import SpectraPlanners from "./components/SpectraPlanners";

/* Services landing + nested routes */
import Services from "./pages/Services";

import AdministrativeExecutive from "./pages/AdministrativeExecutive";
import MedicalVirtualAssistance from "./pages/MedicalVirtualAssistance";
import VideoEditing from "./pages/VideoEditing";
import AccountingBookkeeping from "./pages/AccountingBookkeeping";
import SocialMediaManagement from "./pages/SocialMediaManagement";
import LeadsGeneration from "./pages/LeadsGeneration";
import DigitalMarketing from "./pages/DigitalMarketing";
import WebsiteAppDevelopment from "./pages/WebsiteAppDevelopment";
import CustomizedCRMSoftware from "./pages/CustomizedCRMSoftware";
import BusinessDevelopment from "./pages/BusinessDevelopment";
import CallCenterSupport from "./pages/CallCenterSupport";

import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsConditions from "./components/TermsConditions";

import CaseStudies from "./components/CaseStudies";
import CaseStudy1 from "./components/CaseStudy1";
import CaseStudy2 from "./components/CaseStudy2";
import CaseStudy3 from "./components/CaseStudy3";
import CaseStudy4 from "./components/CaseStudy4";

import Blog from "./components/Blog";
import Blog1 from "./components/Blog1";
import Blog2 from "./components/Blog2";
import Blog3 from "./components/Blog3";
import Blog4 from "./components/Blog4";
import BlogPost from "./components/BlogPost";
import GlobalBlogRedirect from "./components/GlobalBlogRedirect";

import TawkMessenger from "./components/TawkMessenger";

import ScrollToTopButton from "./components/ScrollToTopButton";
import ServicesNew from "./pages/ServicesNew";


function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <Router>
      <ScrollToTop /> {/* ✅ Ensures scroll to top on every route change */}
      <TawkMessenger />
      <Header isDark={isDark} setIsDark={setIsDark} showThemeToggle={true} />
      <Breadcrumbs isDark={isDark} />
      <ScrollToTopButton />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/spectra-planners" element={<SpectraPlanners />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/FAQ" element={<FAQ />} />

        {/* Services landing and nested routes */}
        <Route path="/services/*" element={<Services />}>
          <Route path="administrative-executive" element={<AdministrativeExecutive />} />
          <Route path="medical-virtual-assistance" element={<MedicalVirtualAssistance />} />
          <Route path="video-editing" element={<VideoEditing />} />
          <Route path="accounting-bookkeeping" element={<AccountingBookkeeping />} />
          <Route path="social-media-management" element={<SocialMediaManagement />} />
          <Route path="leads-generation" element={<LeadsGeneration />} />
          <Route path="digital-marketing" element={<DigitalMarketing />} />
          <Route path="website-app-development" element={<WebsiteAppDevelopment />} />
          <Route path="customized-crm-software" element={<CustomizedCRMSoftware />} />
          <Route path="business-development" element={<BusinessDevelopment />} />
          <Route path="call-center-support" element={<CallCenterSupport />} />
        </Route>

        <Route path="/ServicesNew/*" element={<ServicesNew />}>
          <Route path="administrative-executive" element={<AdministrativeExecutive />} />
          <Route path="medical-virtual-assistance" element={<MedicalVirtualAssistance />} />
          <Route path="video-editing" element={<VideoEditing />} />
          <Route path="accounting-bookkeeping" element={<AccountingBookkeeping />} />
          <Route path="social-media-management" element={<SocialMediaManagement />} />
          <Route path="leads-generation" element={<LeadsGeneration />} />
          <Route path="digital-marketing" element={<DigitalMarketing />} />
          <Route path="website-app-development" element={<WebsiteAppDevelopment />} />
          <Route path="customized-crm-software" element={<CustomizedCRMSoftware />} />
          <Route path="business-development" element={<BusinessDevelopment />} />
          <Route path="call-center-support" element={<CallCenterSupport />} />
        </Route>


        {/* Root-level service routes removed — use nested `/services/*` routes instead */}

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />

        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/digital-revamp-myrenewhome-dan" element={<CaseStudy1 />} />
        <Route path="/virtual-assistant-insurance-agent-success" element={<CaseStudy2 />} />
        <Route path="/heartland-realty-modern-marketing-system" element={<CaseStudy3 />} />
        <Route path="/digital-makeover-rer-lvi-aleya-bhaloo" element={<CaseStudy4 />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        {/* Legacy WP links redirect to new /blog/:slug routes */}
        <Route path="/globalblog/:slug" element={<GlobalBlogRedirect />} />
        <Route path="/social-media-virtual-assistant" element={<Blog1 />} />
        <Route path="/virtual-assistant-bookkeeping" element={<Blog2 />} />
        <Route path="/affordable-virtual-assistants-for-small-business" element={<Blog3 />} />
        <Route path="/local-seo-for-business-2025" element={<Blog4 />} />

        <Route path="*" element={<Error404 />} />
      </Routes>
      <FooterNew />
    </Router>

  );
}

export default App;
