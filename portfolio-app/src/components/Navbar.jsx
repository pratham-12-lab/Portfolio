import { useState } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = ({ motionEnabled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const resumeUrl = import.meta.env.VITE_RESUME_URL;

  const navItems = [
    { label: 'Work', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' }
  ];

  return (
    <motion.nav 
      className="navbar"
      initial={motionEnabled ? { y: -100, opacity: 0 } : {}}
      animate={motionEnabled ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="navbar-container">
        {/* Logo/Name */}
        <a href="#" className="navbar-logo">
          Pratham L Gaikwad
        </a>

        {/* Desktop Navigation */}
        <div className="navbar-menu">
          {navItems.map((item, index) => (
            <a 
              key={index}
              href={item.href} 
              className="navbar-link"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Resume & CTA Buttons */}
        <div className="navbar-actions">
          <a 
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-resume"
          >
            Resume
          </a>
          <a href="#contact" className="navbar-cta">
            Let's Talk
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M1 15L15 1M15 1H1M15 1V15" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="navbar-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar-mobile ${isMenuOpen ? 'active' : ''}`}>
        {navItems.map((item, index) => (
          <a 
            key={index}
            href={item.href} 
            className="navbar-mobile-link"
            onClick={() => setIsMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a 
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-mobile-link"
          onClick={() => setIsMenuOpen(false)}
        >
          Resume
        </a>
        <a 
          href="#contact" 
          className="navbar-mobile-cta"
          onClick={() => setIsMenuOpen(false)}
        >
          Let's Talk
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
