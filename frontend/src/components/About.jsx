import { motion } from 'framer-motion';
import { FiCode, FiServer, FiDatabase, FiAward } from 'react-icons/fi';
import './About.css';

const highlights = [
  { icon: <FiCode />, label: 'Frontend', desc: 'React, HTML, CSS, JS' },
  { icon: <FiServer />, label: 'Backend', desc: 'Node.js, Express' },
  { icon: <FiDatabase />, label: 'Database', desc: 'MongoDB, Postgres' },
  { icon: <FiAward />, label: 'Intern', desc: 'Currently learning & growing' },
];

export default function About() {
  return (
    <section className="about" id="about" aria-label="About section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
          <p className="section-subtitle">Get to know me a little better</p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Who am I?</h3>
            <p>
              I&apos;m a passionate software developer currently working as an intern, focused on building
              full-stack web applications. I love turning ideas into clean, functional products that deliver
              real value.
            </p>
            <p>
              I work primarily with <strong>React</strong> on the frontend and <strong>Node.js + Postgres</strong> on
              the backend. I&apos;m constantly learning new technologies and best practices to improve my craft.
            </p>
            <p>
              When I&apos;m not coding, I enjoy exploring open-source projects, reading tech articles, and
              collaborating with other developers on interesting challenges.
            </p>

            <div className="about-info">
              <div className="info-item">
                <span className="info-label">Location</span>
                <span className="info-value">Addis Ababa, Country</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">edensahlie19@gmail.com</span>
              </div>
              <div className="info-item">
                <span className="info-label">Status</span>
                <span className="info-value available">Available for work</span>
              </div>
              <div className="info-item">
                <span className="info-label">Experience</span>
                <span className="info-value">middle Level</span>
              </div>
            </div>

            <a href="/Resume.pdf" download className="btn btn-primary" aria-label="Download resume PDF">
              Download Resume
            </a>
          </motion.div>

          <motion.div
            className="about-cards"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {highlights.map((item, i) => (
              <div className="highlight-card" key={i}>
                <div className="highlight-icon" aria-hidden="true">{item.icon}</div>
                <div>
                  <h4>{item.label}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
