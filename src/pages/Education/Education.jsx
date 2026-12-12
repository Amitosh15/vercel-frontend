import "./Education.css";
import { motion } from "motion/react";

const educationData = [
  {
    title: "Bachelor of Computer Application",
    subtitle: "Kota University",
    year: "2020 - 2024",
    description:
      "Graduated with honors, focusing on web development, networking, and database management systems.",
    certificateUrl:
      "https://drive.google.com/file/d/1R_8yUVAtCC-cLvrvwACHE7_6IhxipiAq/view?usp=drive_link",
  },
  {
    title: "Higher Secondary",
    subtitle: "M.J. Children's Senior Secondary School",
    year: "2019 - 2020",
    description: "Completed 12th grade with a focus on arts and computer studies.",
    certificateUrl:
      "https://drive.google.com/file/d/1_7h6DBRt79pUGf1SwkbGycpbPsVvezVb/view?usp=drive_link",
  },
];

const Education = () => {
  return (
    <section className="education-container" id="education">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        EDUCATION
      </motion.h2>
      <div className="education-cards">
        {educationData.map((item, idx) => (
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
                  View Degree
                </button>
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
