import "./Projects.css";
import { useState } from "react";
import { motion } from "motion/react";

const projectData = [
  {
    title: "AI-Powered Event Decoration Platform",
    description:
      "A full-stack AI-powered platform for a balloon decoration business enabling customers to browse event packages, interact with an AI assistant, and book services online. Built frontend features with React/Next.js and Tailwind CSS, FastAPI backend services, Google Gemini 2.5 Flash AI agents for customer support and admin operations, and automated CI/CD workflows.",
    languages: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "FastAPI",
      "Gemini 2.5 Flash",
      "GitLab",
      "CI/CD",
    ],
  },
  {
    title: "Online Grocery & Inventory Platform (Backend)",
    description:
      "A secure MERN stack grocery e-commerce and real-time inventory management platform. Implemented JWT-based session handling, bcrypt password hashing, and custom middleware for protected routes and admin authorization, connecting backend authentication states with private React routes using Agile/Scrum practices, Jira, and Claude Haiku.",
    languages: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "bcrypt",
      "React",
      "REST API",
      "Jira",
    ],
  },
  {
    title: "E-Commerce Clothing & Admin Panel (Frontend)",
    description:
      "Collaborated on a full-stack e-commerce clothing platform enabling product browsing, filtering, cart management, and order placement. Designed and built a comprehensive admin panel with an interactive dashboard for product CRUD, order tracking, and user account management using React, Redux, Tailwind CSS, Jira, GitHub Copilot, and Claude Haiku.",
    languages: [
      "React",
      "Redux",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Jira",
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
              className={`project-card${isExpanded ? " expanded" : ""}`}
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
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
