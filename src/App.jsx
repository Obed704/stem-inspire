import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/pages/home.jsx";
import OurProjects from "./components/pages/ourProject.jsx";
import FundTheirFuture from "./components/pages/donate.jsx";
import WomenInStem from "./components/pages/champions.jsx";
import GetInvolved from "./components/pages/getInvolvedPage.jsx";
import DownloadsSection from "./components/pages/resources.jsx";
import About from "./components/pages/about.jsx";
import ContactUs from "./components/pages/contact.jsx";
import FtcPage from "./components/pages/ftc.jsx";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home bg={"bg-black/80"} />} />
        <Route path="/ourProjects" element={<OurProjects />} />
        <Route path="/donate" element={<FundTheirFuture />} />
        <Route path="/champions" element={<WomenInStem />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/resources" element={<DownloadsSection />} />
        <Route path="/about" element={<About />} />
        <Route path="/ftc" element={<FtcPage />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
    </Router>
  );
}

export default App;
