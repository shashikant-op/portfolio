import "./index.css"
import BackgroundNoise from './background/noisybg'
import AnimatedCursor from 'react-animated-cursor'
import Livetime from "./ui/live-clock"
import Magneticwraper from "./ui/mangnetic_wraper"
import Landingpage from "./section/landing"
import Feature from "./section/feature"
import Scrolldown from "./ui/scrolldownbtn"
import { HiArrowDown } from "react-icons/hi";
import Project from "./section/project"
import About from "./section/about"
import Footer from "./section/footer"
import TechStack from "./component/techstack"
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AOS from 'aos';
import 'aos/dist/aos.css';
import DBMSRoadmapLauncher from "./section/taks"
import { LettersProvider } from "./context/LettersContext";
import LettersPage from "./pages/LettersPage";
import LetterDetailPage from "./pages/LetterDetailPage";
import AdminDashboard from "./pages/AdminDashboard";
import FloatingLettersBtn from "./component/letters/FloatingLettersBtn";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }
    const raf = requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);
  return null;
}

function PortfolioHome() {
  return (
    <div className="w-full overflow-x-hidden">
      <div>
        <Landingpage />
        <div className="flex items-center justify-center h-4 md:hidden z-40 pt-[-10]">
          <Magneticwraper>
            <Scrolldown placeholder={<HiArrowDown className="size-20 !font-thin" />} />
          </Magneticwraper>
        </div>
        {/* live timezone */}
        <div className="relative left-35 md:left-170 lg:bottom-4 lg:right-4 z-[50] !text-4xl">
          <Livetime city="Asia/Kolkata" />
        </div>
        <Feature />
        <div className="mt-3">
          <Project />
        </div>
        <div>
          <About />
        </div>
        <div>
          <TechStack />
        </div>
        <div className="select-none">
          <DBMSRoadmapLauncher />
        </div>
        <div>
          <Footer />
        </div>
      </div>
      <FloatingLettersBtn />
    </div>
  );
}

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800, // Animation duration
      easing: 'ease-out-back', // Elegant easing curve
      once: true, // Animations only run once
    });
  }, []);

  return (
    <LettersProvider>
      <div className="w-full min-h-screen">
        <AnimatedCursor />
        <BackgroundNoise />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<PortfolioHome />} />
          <Route path="/letters" element={<LettersPage />} />
          <Route path="/letters/:slug" element={<LetterDetailPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<PortfolioHome />} />
        </Routes>
      </div>
    </LettersProvider>
  )
}

export default App
