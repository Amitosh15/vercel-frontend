import "./Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaBootstrap,
  FaGithub,
} from "react-icons/fa";
import {
  SiMongodb,
  SiRedux,
  SiExpress,
  SiTailwindcss,
  SiClaude,
  SiGithubcopilot,
  SiGithubactions,
} from "react-icons/si";
import { motion } from "motion/react";

const skillsList = [
  { icon: <FaHtml5 color="#e44d26" />, name: "HTML5" },
  { icon: <FaCss3Alt color="#1572b6" />, name: "CSS3" },
  { icon: <FaJs color="#f7df1e" />, name: "JavaScript" },
  { icon: <FaReact color="#61dafb" />, name: "React" },
  { icon: <FaNodeJs color="#3c873a" />, name: "Node.js" },
  { icon: <SiExpress color="#fff" />, name: "Express" },
  { icon: <SiMongodb color="#47a248" />, name: "MongoDB" },
  { icon: <SiRedux color="#764abc" />, name: "Redux" },
  { icon: <FaBootstrap color="#7952b3" />, name: "Bootstrap" },
  { icon: <SiTailwindcss color="#06b6d4" />, name: "Tailwind CSS" },
  { icon: <FaGitAlt color="#f34f29" />, name: "Git" },
  { icon: <FaGithub color="#fff" />, name: "GitHub" },
  { icon: <SiGithubactions color="#2088ff" />, name: "CI/CD" },
  { icon: <SiClaude color="#d97757" />, name: "Claude" },
  { icon: <SiGithubcopilot color="#fff" />, name: "GitHub Copilot" },
];

const Skills = () => {
  return (
    <section className="skills-container" id="skills">
      <div className="heading">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          SKILLS
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Here are some of the technologies and tools I specialize in, ranging
          from modern frontend frameworks to backend architectures, databases,
          and version control systems.
        </motion.p>
        <div className="skills-card">
          {skillsList.map((skill, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                scale: { type: "spring", stiffness: 260, damping: 20 },
              }}
              className="skill-icon"
              key={idx}
            >
              {skill.icon}
              <span>{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
