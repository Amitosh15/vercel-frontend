import "./Experience.css";

const experienceData = [
  {
    role: "MERN Stack Developer Intern",
    company: "Internship Experience",
    period: "6 Months",
    details: [
      "Worked as a MERN Stack Developer intern, building and improving full-stack web applications.",
      "Developed responsive frontend interfaces and integrated them with backend APIs for smooth user experiences.",
      "Collaborated on database modeling, API development, and feature implementation using MongoDB, Express, React, and Node.js.",
    ],
  },
  {
    role: "AI-Powered Decoration Business Platform",
    company: "Balloon Decoration Business",
    period: "Project Work",
    details: [
      "Worked on an AI-powered project for a balloon decoration business to improve customer support and booking flow.",
      "Developed frontend features using React and Tailwind CSS to create a modern, user-friendly interface.",
      "Integrated AI-powered assistance using Gemini 2.5 Flash to support customer queries and automate business interactions.",
    ],
  },
];

const Experience = () => {
  return (
    <section className="experience-container" id="experience">
      <h2>EXPERIENCE</h2>
      <div className="experience-cards">
        {experienceData.map((item, idx) => (
          <div className="experience-card" key={idx}>
            <h3>{item.role}</h3>
            <h4>{item.company}</h4>
            <span className="experience-period">{item.period}</span>
            <ul>
              {item.details.map((detail, i) => (
                <li key={i}>{detail}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
