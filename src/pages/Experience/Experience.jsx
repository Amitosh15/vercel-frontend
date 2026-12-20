import "./Experience.css";
import { motion } from "motion/react";

const experienceData = [
  {
    role: "Full-Stack Developer",
    period: "3 Years of Professional Experience",
    summary: (
      <>
        Full-Stack Developer with{" "}
        <span className="experience-highlight">2 years</span> of professional
        experience building, securing, and deploying web applications. Strong
        expertise in end-to-end{" "}
        <span className="experience-highlight">
          frontend and backend engineering
        </span>
        , specializing in responsive user interfaces, secure{" "}
        <span className="experience-highlight">JWT-based authentication</span>,{" "}
        <span className="experience-highlight">bcrypt</span> password hashing,
        and custom middleware for{" "}
        <span className="experience-highlight">
          Role-Based Access Control (RBAC)
        </span>
        . Skilled in designing clean{" "}
        <span className="experience-highlight">RESTful APIs</span> and
        optimizing development workflows by using AI tools like{" "}
        <span className="experience-highlight">Claude</span>,{" "}
        <span className="experience-highlight">GitHub Copilot</span>. Hands-on
        experience configuring{" "}
        <span className="experience-highlight">CI/CD pipelines</span> for
        automated testing and continuous, reliable{" "}
        <span className="experience-highlight">cloud deployment</span>. Adept at
        working in <span className="experience-highlight">Agile</span>{" "}
        environments and collaborating with cross-functional teams and
        stakeholders to deliver high-impact software solutions.
      </>
    ),
  },
];

const Experience = () => {
  return (
    <section className="experience-container" id="experience">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        EXPERIENCE
      </motion.h2>
      <div className="experience-cards">
        {experienceData.map((item, idx) => (
          <motion.div
            className="experience-card"
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.2, ease: "easeOut" }}
          >
            <h3>{item.role}</h3>
            <span className="experience-period">{item.period}</span>
            <p className="experience-summary">{item.summary}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
