import React from 'react';
import { Helmet } from 'react-helmet-async';
import AboutV1Hero from '../components/AboutV1Hero';
import DiverseTeamSection from '../components/DiverseTeamSection';
import DepartmentsSection from '../components/DepartmentsSection';
import OurTeamSection from '../components/OurTeamSection';
import GetInTouch from '../components/GetInTouch';
import MissionVision from '../components/MissionVision';
import Timeline from '../components/Timeline';
import FooterNew from '../components/FooterNew';
import Founder from '../components/Founder';
import TeamSection from '../components/TeamSection';
import Achievements from '../components/Achievements';

const AboutPage = () => {
  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>About Global Assist Inc | Our Story, Mission & Team</title>
        <meta name="description" content="Learn about Global Assist Inc — a leading virtual assistant company with offices in the USA, Canada, India, and the Philippines. Discover our mission, vision, and expert team." />
      </Helmet>
      <AboutV1Hero />
      <DiverseTeamSection />
      <Founder/>
      <MissionVision />
      <Timeline />
      
      {/* <OurTeamSection/> */}
      <Achievements/>
      <DepartmentsSection />
      {/* <GetInTouch/> */}
      <TeamSection/>
      
    </div>
  );
};

export default AboutPage;