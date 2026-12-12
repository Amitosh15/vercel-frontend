import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { useScroll, useSpring, motion } from "motion/react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const handleNavClick = (id) => {
    setIsOpen(false);
    if (id === "about") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <Link
        to="/"
        className="navbar-logo"
        onClick={() => handleNavClick("about")}
      >
        Amitosh
      </Link>

      {/* Hamburger button */}
      <button
        className="navbar-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        type="button"
      >
        {isOpen ? (
          <FiX size={28} color="#fff" />
        ) : (
          <FiMenu size={28} color="#fff" />
        )}
      </button>

      <ul className={`navbar-links${isOpen ? " open" : ""}`}>
        <li>
          <Link to="/#about" onClick={() => handleNavClick("about")}>
            About
          </Link>
        </li>
        <li>
          <Link to="/#education" onClick={() => handleNavClick("education")}>
            Education
          </Link>
        </li>
        <li>
          <Link to="/#experience" onClick={() => handleNavClick("experience")}>
            Experience
          </Link>
        </li>
        <li>
          <Link to="/#certification" onClick={() => handleNavClick("certification")}>
            Certification
          </Link>
        </li>
        <li>
          <Link to="/#skills" onClick={() => handleNavClick("skills")}>
            Skills
          </Link>
        </li>
        <li>
          <Link to="/#projects" onClick={() => handleNavClick("projects")}>
            Projects
          </Link>
        </li>
        <li>
          <Link to="/#contact" onClick={() => handleNavClick("contact")}>
            Contact
          </Link>
        </li>
      </ul>

      {/* Top scroll progress indicator */}
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />
    </nav>
  );
};

export default Navbar;
