import Navbar from "../Header";
import HeroSection from "../welcome";
import MissionVision from "../visionMission";
import ChampionsSection from "../champions";
import StatsSection from "../counter";
import TestimonialsSlider from "../comments";
import GetInvolved from "../getInvolved";
import SponsorsSection from "../sponsorSection";
import GetInvolvedPage from "../pages/getInvolvedPage"
import Footer from "../Footer";

function App() {
  return (
    <>
      <Navbar/>
      <HeroSection />
      <MissionVision />
      <ChampionsSection />
      <StatsSection />
      <TestimonialsSlider />
      <GetInvolved />
      <GetInvolvedPage/>
      <SponsorsSection />
      <Footer />
    </>
  );
}

export default App;
