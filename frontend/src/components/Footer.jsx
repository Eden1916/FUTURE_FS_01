import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiTwitter, FiHeart } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">Eden<span className="dot">.</span></span>
          <p>Building things for the web, one line at a time.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {['home', 'about', 'skills', 'projects', 'resume', 'contact'].map((s) => (
            <Link key={s} to={s} smooth duration={500} offset={-70}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </Link>
          ))}
        </nav>

        <div className="footer-socials" aria-label="Social links">
          <a href="https://github.com/Eden1916" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href="https://www.linkedin.com/in/eden-sahlie-729b45357/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href="https://x.com/e_sahlie" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <FiTwitter />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {year} Eden. Made with <FiHeart aria-label="love" className="heart" /> using React, Node.js & MongoDB.
        </p>
      </div>
    </footer>
  );
}
