import "./About.css";
import profileImg from "../../assets/Profile.png";
import { TypeAnimation } from "react-type-animation";
import { motion } from "motion/react";

const Home = () => {
  return (
    <section className="about-container" id="about">
      <div className="about-content">
        <motion.div
          className="main-text"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span> Hi, I am </span>
          <span>Amitosh Kashyap</span>
          <TypeAnimation
            sequence={[
              1000,
              "Frontend Developer",
              1500,
              "MERN Stack Developer",
              1500,
              "Full-Stack Web Developer",
              1500,
            ]}
            wrapper="span"
            speed={50}
            style={{ fontSize: "2rem", display: "inline-block" }}
            repeat={Infinity}
            className="type-animation"
          />
          <p>
            I am a full-stack developer skilled in building responsive,
            scalable, and user-centric web applications. I specialize in the
            MERN stack (MongoDB, Express, React, Node.js) with modern tooling.
          </p>
          <div className="button">
            <a href="/Resume.pdf" download="Amitosh_Kashyap_Resume.pdf">
              <button type="button">DOWNLOAD CV</button>
            </a>
          </div>
        </motion.div>
        <motion.div
          className="about-image-wrapper"
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img
            src={profileImg}
            className="about-image"
            alt="Amitosh Kashyap - MERN Stack Developer"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
