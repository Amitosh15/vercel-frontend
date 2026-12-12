import "./Projects.css";
import { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "motion/react";

const projectData = [
  {
    title: "AI-Powered Event Decoration Platform",
    description:
      "A full-stack AI-powered booking platform enabling customers to browse event packages, interact with an AI assistant, and book services online. Integrated Google Gemini API for automated inquiry resolution, coupled with automated CI/CD workflows for reliable releases.",
    githubUrl: "https://github.com/Amitosh15",
    liveUrl: "https://github.com/Amitosh15",
    languages: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "Gemini AI",
      "CI/CD",
    ],
  },
  {
    title: "Business Management Platform",
    description:
      "A full-stack enterprise web application integrating employee attendance tracking, leave requests, and inventory operations. Built with JWT authentication, custom middleware, and protected routing. Followed Agile methodologies with CI/CD automation.",
    githubUrl: "https://github.com/Amitosh15",
    liveUrl: "https://github.com/Amitosh15",
    languages: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
      "REST API",
    ],
  },
  {
    title: "Full-Stack E-Commerce Platform",
    description:
      "A responsive e-commerce web application featuring dynamic catalog filtering, cart management, user authentication, and secure checkout flow. Integrated RESTful backend services with MongoDB persistence and optimized React state management.",
    githubUrl: "https://github.com/Amitosh15",
    liveUrl: "https://github.com/Amitosh15",
    languages: [
      "React",
      "Redux",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
    ],
  },
];

const Projects = () => {
  const [expandedCards, setExpandedCards] = useState({});
  const characterLimit = 150;

  const toggleExpanded = (index) => {
    setExpandedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section className="projects-container" id="projects">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        PROJECTS
      </motion.h2>
      <div className="projects-cards">
        {projectData.map((project, idx) => {
          const isExpanded = expandedCards[idx];
          const isLongText = project.description.length > characterLimit;
          const displayText =
            isExpanded || !isLongText
              ? project.description
              : `${project.description.slice(0, characterLimit)}...`;

          return (
            <motion.div
              className="project-card"
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.18, ease: "easeOut" }}
            >
              <h3>{project.title}</h3>
              <p className="project-description">{displayText}</p>

              {isLongText && (
                <button
                  type="button"
                  className="project-btn-toggle"
                  onClick={() => toggleExpanded(idx)}
                >
                  {isExpanded ? "Read Less" : "Read More"}
                </button>
              )}

              <div className="project-language">
                {project.languages.map((lang, i) => (
                  <span className="project-lang" key={i}>
                    {lang}
                  </span>
                ))}
              </div>

              <div className="project-links">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn project-link-demo"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
