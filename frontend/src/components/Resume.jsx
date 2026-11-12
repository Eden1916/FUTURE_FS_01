import { motion } from 'framer-motion';
import { FiBriefcase, FiBook, FiDownload } from 'react-icons/fi';
import './Resume.css';

const experience = [
  {
    role: 'Software Developer Intern',
    company: 'Your Company Name',
    period: '2026 – Present',
    desc: 'Building full-stack web features using React, Node.js, and MongoDB. Collaborating with senior developers, participating in code reviews, and contributing to production deployments.',
    tags: ['React', 'Node.js', 'MongoDB'],
  },
  {
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    period: '2025 – 2026',
    desc: 'Developed responsive websites for small businesses using HTML, CSS, and JavaScript. Integrated APIs and managed client requirements independently.',
    tags: ['HTML', 'CSS', 'JavaScript', 'APIs'],
  },
];

const education = [
  {
    degree: "Bachelor's in Computer Science",
    school: 'Your University',
    period: '2022 – 2026',
    desc: 'Relevant coursework: Data Structures, Algorithms, Web Development, Database Systems, Software Engineering.',
    tags: ['CS', 'Web Dev', 'Databases'],
  },
  {
    degree: 'High School Diploma',
    school: 'Your High School',
    period: '2018 – 2022',
    desc: 'Graduated with distinction. Participated in coding competitions and tech clubs.',
    tags: ['Programming', 'Mathematics'],
  },
];

function TimelineItem({ item, isExp }) {
  return (
    <motion.div
      className="timeline-item"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="timeline-dot" aria-hidden="true" />
      <div className="timeline-content">
        <div className="timeline-header">
          <h3>{isExp ? item.role : item.degree}</h3>
          <span className="timeline-period">{item.period}</span>
        </div>
        <p className="timeline-org">{isExp ? item.company : item.school}</p>
        <p className="timeline-desc">{item.desc}</p>
        <div className="timeline-tags" aria-label="Related technologies">
          {item.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Resume() {
  return (
    <section className="resume" id="resume" aria-label="Resume section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">My <span className="gradient-text">Resume</span></h2>
          <p className="section-subtitle">My experience and educational background</p>
        </motion.div>

        <div className="resume-grid">
          {/* Experience */}
          <div className="resume-column">
            <div className="column-header">
              <FiBriefcase aria-hidden="true" />
              <h3>Experience</h3>
            </div>
            <div className="timeline">
              {experience.map((item, i) => (
                <TimelineItem key={i} item={item} isExp />
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="resume-column">
            <div className="column-header">
              <FiBook aria-hidden="true" />
              <h3>Education</h3>
            </div>
            <div className="timeline">
              {education.map((item, i) => (
                <TimelineItem key={i} item={item} isExp={false} />
              ))}
            </div>
          </div>
        </div>

        <div className="resume-cta">
          <a href="/Resume.pdf" download className="btn btn-primary" aria-label="Download full resume as PDF">
            <FiDownload aria-hidden="true" />
            Download Full Resume
          </a>
        </div>
      </div>
    </section>
  );
}
