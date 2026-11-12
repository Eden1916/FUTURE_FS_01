import { motion } from 'framer-motion';
import {
  FiCode, FiServer, FiDatabase, FiTool,
} from 'react-icons/fi';
import './Skills.css';

const skillCategories = [
  {
    icon: <FiCode />,
    title: 'Frontend',
    skills: [
      { name: 'React.js', level: 80 },
      { name: 'HTML5 / CSS3', level: 90 },
      { name: 'JavaScript (ES6+)', level: 82 },
      { name: 'Responsive Design', level: 85 },
    ],
  },
  {
    icon: <FiServer />,
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 75 },
      { name: 'Express.js', level: 73 },
      { name: 'REST APIs', level: 78 },
      { name: 'Authentication (JWT)', level: 65 },
    ],
  },
  {
    icon: <FiDatabase />,
    title: 'Database',
    skills: [
      { name: 'MongoDB', level: 70 },
      { name: 'Mongoose ODM', level: 48 },
      { name: 'MySQL', level:50 },
      { name: 'Postgres', level: 85 },
    ],
  },
  {
    icon: <FiTool />,
    title: 'Tools & Others',
    skills: [
      { name: 'Git / GitHub', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'Postman', level: 65 },
      { name: 'npm / yarn', level: 80 },
    ],
  },
];

export default function Skills() {
  return (
    <section className="skills" id="skills" aria-label="Skills section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">My <span className="gradient-text">Skills</span></h2>
          <p className="section-subtitle">Technologies I work with on a daily basis</p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              className="skill-category"
              key={catIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
            >
              <div className="category-header">
                <span className="category-icon" aria-hidden="true">{cat.icon}</span>
                <h3>{cat.title}</h3>
              </div>

              <ul className="skill-list">
                {cat.skills.map((skill, i) => (
                  <li key={i} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar" role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${skill.name} proficiency`}>
                      <motion.div
                        className="skill-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.1 + 0.3 }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
