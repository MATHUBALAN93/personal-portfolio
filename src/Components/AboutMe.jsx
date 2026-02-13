import { motion } from "framer-motion";

function AboutMe() {
  return (
    <motion.div
      className="about" id = "about"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      animate = {{x : 0 ,opacity :1}}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2>About Me</h2>

      <p>
        I’m Mathubalan M, a <span><b>MERN Stack Developer</b></span> and AI & Data Science student.
        Skilled in <span><b>JavaScript, React, Node.js, Express, MongoDB, Java, C, HTML, CSS, and SQL</b></span>.
      </p>

      <p>
        I build responsive web applications and work on projects involving 
        <span><b>full stack development and problem solving</b></span>.
        Currently focused on mastering MERN Stack and Data Structures & Algorithms.
      </p>

    </motion.div>
  );
}


export default AboutMe;