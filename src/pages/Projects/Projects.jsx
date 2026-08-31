import "./Projects.css";
import { useState } from "react";

const projectData = [
  {
    title: "AI-Powered Event Decoration Booking & Management Platform",
    description:
      "A full-stack AI-powered platform for a balloon decoration business, enabling customers to browse event packages, interact with an AI assistant, and book services online. Implemented AI-driven customer support and business management agents using Google Gemini, improving customer engagement and reducing manual administrative effort. Enhanced software reliability by implementing automated end-to-end testing and CI/CD workflows, ensuring faster and more stable deployments.",
    link: "#",
    languages: [
      "HTML5",
      "CSS3",
      "Tailwind",
      "React",
      "Node",
      "Express",
      "MongoDb",
      "Claude",
    ],
  },
  {
    title: "Business Management Platform",
    description:
      "A Full-Stack Business Management Web Application that integrates employee management, attendance tracking, leave management, and inventory operations into a single platform. Improved security through JWT-based authentication, custom middleware, protected routes, and secure login features. Implemented CI/CD pipelines to automate build, testing, and deployment processes for faster and more reliable releases. Delivered the project using Agile practices with Jira and enhanced development productivity using AI-powered tools such as GitHub Copilot and Claude Code.",
    languages: ["Wordpress", "Elementor", "Plugins"],
  },
  // {
  //   title: "Full-stack E-commerce Clothing Platform",
  //   description:
  //     "A full-stack e-commerce clothing platform that provides a smooth and user-friendly shopping experience. Users can browse products, apply filters, manage shopping carts, and place orders securely. Built responsive and reusable frontend components using React and integrated REST APIs for seamless data communication between the frontend and backend.",
  //   languages: [
  //     "HTML",
  //     "CSS",
  //     "JavaScript",
  //     "Tailwind",
  //     "React",
  //     "MongoDb",
  //     "Node",
  //     "Express",
  //   ],
  // },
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
      <h2>PROJECTS</h2>
      <div className="projects-cards">
        {projectData.map((project, idx) => {
          const isExpanded = expandedCards[idx];
          const isLongText = project.description.length > characterLimit;
          const displayText =
            isExpanded || !isLongText
              ? project.description
              : `${project.description.slice(0, characterLimit)}...`;

          return (
            <div className="project-card" key={idx}>
              <h3>{project.title}</h3>
              <p className="project-description">{displayText}</p>

              {isLongText && (
                <button
                  type="button"
                  className="project-btn"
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
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
