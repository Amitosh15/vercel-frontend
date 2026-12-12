import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import "./App.css";

import About from "./pages/About/About";
import Education from "./pages/Education/Education";
import Experience from "./pages/Experience/Experience";
import Certification from "./pages/Certification/Certification";
import Skills from "./pages/Skills/Skills";
import Project from "./pages/Projects/Projects";
import Contact from "./pages/Contact/Contact";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const App = () => {
  const location = useLocation();

  useEffect(() => {
    const target = location.hash
      ? location.hash.replace("#", "")
      : location.pathname.replace("/", "");

    if (target && target !== "" && target !== "about") {
      const el = document.getElementById(target);
      if (el) {
        // Small delay to ensure DOM is ready on initial mount
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 50);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <About />
        <Education />
        <Experience />
        <Certification />
        <Skills />
        <Project />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
