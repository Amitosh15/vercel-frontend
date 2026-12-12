import "../Education/Education.css";
import { motion } from "motion/react";

const certificateData = [
  {
    title: "Full-Stack Web Development Certification",
    subtitle: "Udemy",
    year: "2025",
    description:
      "Completed a certification in full-stack web development, covering modern technologies such as React, Node.js, Express, and MongoDB.",
    certificateUrl:
      "https://drive.google.com/file/d/13G1pzY5C3CPy5lT41CI5SrFeUhVRJfvT/view?usp=drive_link",
  },
  {
    title: "Website Design & Development",
    subtitle: "Top Career Computers",
    year: "2019",
    description:
      "Learned the fundamentals of web development including HTML, CSS, JavaScript, PHP, and Bootstrap.",
    certificateUrl:
      "https://drive.google.com/file/d/1FzTXfeXoK5JBD1N_MHmxcaXFcxPldo9u/view?usp=drive_link",
  },
];

const Certificate = () => {
  return (
    <section className="education-container" id="certification">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        CERTIFICATION
      </motion.h2>
      <div className="education-cards">
        {certificateData.map((item, idx) => (
          <motion.div
            className="education-card"
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.2, ease: "easeOut" }}
          >
            <h3>{item.title}</h3>
            <h4>{item.subtitle}</h4>
            <span className="education-year">{item.year}</span>
            <p>{item.description}</p>
            {item.certificateUrl && (
              <a
                href={item.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="certificate-btn" type="button">
                  View Certificate
                </button>
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certificate;
