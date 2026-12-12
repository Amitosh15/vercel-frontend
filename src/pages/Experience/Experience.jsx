import "./Experience.css";
import { motion } from "motion/react";

const experienceData = [
  {
    role: "MERN Stack Developer Intern",
    company: "Web Development Internship",
    period: "6 Months",
    details: [
      "Worked as a MERN Stack Developer intern, developing and maintaining full-stack web applications.",
      "Built clean, responsive UI components in React and integrated them with Node.js/Express REST APIs.",
      "Collaborated on database schema design in MongoDB, implementing data validation and authentication flows.",
      "Participated in agile code reviews, debugging, and optimizing web performance.",
    ],
  },
  {
    role: "Full-Stack & AI Solutions Developer",
    company: "Freelance / Client Solution",
    period: "Project Work",
    details: [
      "Engineered an automated customer booking and support platform for a local event decoration business.",
      "Created a responsive frontend using React and modern CSS, enhancing user booking convenience.",
      "Integrated Gemini AI API to answer customer inquiries in real time, decreasing manual administrative overhead.",
      "Configured automated deployments and CI/CD pipelines to ensure high availability.",
    ],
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
            <h4>{item.company}</h4>
            <span className="experience-period">{item.period}</span>
            <ul>
              {item.details.map((detail, i) => (
                <li key={i}>{detail}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
