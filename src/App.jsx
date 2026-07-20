import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { Outlet } from "react-router-dom";
import "./App.css";

import About from "./pages/About/About";
import Education from "./pages/Education/Education";
import Certification from "./pages/Certification/Certification";
import Skills from "./pages/Skills/Skills";
import Project from "./pages/Projects/Projects";
import Contact from "./pages/Contact/Contact";
import { useEffect, useState } from "react";

const App = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div className="app-container">
      {isMobile ? (
        <>
          <Navbar isMobile={isMobile} />
          <section>
            <About />
          </section>
          <section>
            <Education />
          </section>
          <section>
            <Certification />
          </section>
          <section>
            <Skills />
          </section>
          <section>
            <Project />
          </section>
          <section>
            <Contact />
          </section>
          <Footer />
        </>
      ) : (
        <>
          <Navbar />
          <main className="main-content">
            <Outlet />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
