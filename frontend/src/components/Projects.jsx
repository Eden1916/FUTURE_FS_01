import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import './Projects.css';

const allProjects = [
  {
    title: 'Portfolio Website',
    desc: 'A personal portfolio built with React, Node.js and MongoDB to showcase skills and projects with an interactive UI.',
    tags: ['React', 'Node.js', 'MongoDB'],
    category: 'fullstack',
    github: 'https://github.com/Eden1916/My-Portfolio',
    live: 'https://my-portfolio-nine-gray-thibkp8i93.vercel.app/',
    featured: true,
  },
  {
    title: 'Liyu Restaurant',
    desc: 'A full-stack restaurant management application with user authentication, CRUD operations, and real-time updates.',
    tags: ['React', 'Express', 'Postgres', 'JWT'],
    category: 'fullstack',
    github: 'https://github.com/Eden1916/Restaurant-Management-System',
    live: 'https://restaurant-management-system-d9cleqo9p-eden-sahlie-s-projects.vercel.app/',
    featured: true,
  },
  {
    title: 'Student Roster',
    desc: 'It is used to manage student information including adding, viewing, updating, and deleting student records.',
    tags: ['PHP', 'html', 'CSS'],
    category: 'fullstack',
    github: 'https://github.com/Eden1916/Student_Roster',
    live: 'https://eden.freehosting.dev/roster.php',
    featured: false,
  },
  {
    title: 'Majet',
    desc: 'This is a project which is a customer interface that is used to browse available agricaltural products including Grains, Vegetables, and Fruits with different locations in Ethiopia and buy if the product is available and the user is interested.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    category: 'fullstack',
    github: 'https://github.com/Eden1916/Majet',
    live: null,
    featured: false,
  },
];

const filters = ['all', 'fullstack'];

export default function Projects() {
  const [active, setActive] = useState('all');

  const filtered = active === 'all'
    ? allProjects
    : allProjects.filter((p) => p.category === active);

  return (
    <section className="projects" id="projects" aria-label="Projects section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">My <span className="gradient-text">Projects</span></h2>
          <p className="section-subtitle">Things I&apos;ve built and am proud of</p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="filter-tabs" role="tablist" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`filter-btn ${active === f ? 'active' : ''}`}
              role="tab"
              aria-selected={active === f}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="projects-grid" role="tabpanel">
          <AnimatePresence mode="wait">
            {filtered.map((project, i) => (
              <motion.article
                key={project.title}
                className={`project-card ${project.featured ? 'featured' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                {project.featured && (
                  <span className="featured-badge" aria-label="Featured project">Featured</span>
                )}
                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.desc}</p>
                </div>
                <div className="project-footer">
                  <div className="project-tags" aria-label="Technologies used">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub repository for ${project.title}`}
                    >
                      <FiGithub aria-hidden="true" />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live demo for ${project.title}`}
                      >
                        <FiExternalLink aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
