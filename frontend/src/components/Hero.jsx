import { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiArrowDown } from 'react-icons/fi';
import myPhoto from '../assets/MyPhoto.JPG'
import './Hero.css';

const roles = ['Software Developer', 'React Enthusiast', 'Node.js Developer', 'Problem Solver'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (typing) {
      if (displayed.length < currentRole.length) {
        timeout = setTimeout(() => setDisplayed(currentRole.slice(0, displayed.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section className="hero" id="home" aria-label="Hero section">
      {/* Background particles */}
      <div className="hero-bg" aria-hidden="true">
        {[...Array(20)].map((_, i) => (
          <span key={i} className="particle" style={{ '--i': i }} />
        ))}
      </div>

      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-text"
        >
          <p className="hero-greeting">Hi there, I&apos;m</p>
          <h1 className="hero-name gradient-text">Eden</h1>
          <h2 className="hero-role">
            <span className="role-text">{displayed}</span>
            <span className="cursor" aria-hidden="true">|</span>
          </h2>
          <p className="hero-bio">
            A passionate developer building modern, scalable web applications with clean code and great user experiences.
            Currently working as an intern and eager to grow.
          </p>

          <div className="hero-actions">
            <Link to="projects" smooth duration={500} offset={-70}>
              <button className="btn btn-primary">View My Work</button>
            </Link>
            <Link to="contact" smooth duration={500} offset={-70}>
              <button className="btn btn-outline">Get In Touch</button>
            </Link>
          </div>

          <div className="hero-socials" role="list" aria-label="Social media links">
            <a href="https://github.com/Eden1916" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" role="listitem">
              <FiGithub aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/in/eden-sahlie-729b45357/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" role="listitem">
              <FiLinkedin aria-hidden="true" />
            </a>
            <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="Twitter profile" role="listitem">
              <FiTwitter aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-avatar"
          aria-hidden="true"
        >
          <div className="avatar-ring">
            <div className="avatar-inner" />
          </div>
          <img src={myPhoto} alt="Eden's photo" className="avatar-photo" />
          <div className="floating-badge badge-1">React</div>
          <div className="floating-badge badge-2">Node.js</div>
          <div className="floating-badge badge-3">MongoDB</div>
        </motion.div>
      </div>

      <Link to="about" smooth duration={500} offset={-70} className="scroll-indicator" aria-label="Scroll to about section">
        <FiArrowDown aria-hidden="true" />
      </Link>
    </section>
  );
}
