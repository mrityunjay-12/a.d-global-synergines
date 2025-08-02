import { useEffect } from "react";
import HeroSection from "./Component/HeroSection.jsx";
import Home from "./Pages/Home/Home.jsx";
import Navbar from "./Pages/Home/Navbar/Navbar.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "./Component/Footer.jsx";

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1200, // animation duration
      once: true, // animate only once
      offset: 100, // offset from the viewport
    });
  }, []);
  return (
    <div className="relative">
      <Navbar />
      {/* <HeroSection /> */}
      <Home /> <Footer />
    </div>
  );
}
