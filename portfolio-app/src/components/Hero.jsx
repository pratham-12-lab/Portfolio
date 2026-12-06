import { motion } from 'framer-motion';
import { FaArrowDown } from 'react-icons/fa';
import HalftoneImage from './HalftoneImage';
import images from '../config/images';
import './Hero.css';

const Hero = ({ motionEnabled }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.5 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const imageVariant = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { duration: 1, delay: 0.3 } }
  };

  // Letter animation variants
  const letterAnimation = {
    hidden: { opacity: 0, y: 50 },
    show: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.5,
        ease: [0.6, 0.01, 0.05, 0.95]
      }
    })
  };

  // Name title animation
  const nameAnimation = {
    hidden: { opacity: 0, x: -100 },
    show: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 1,
        ease: [0.6, 0.01, 0.05, 0.95]
      }
    }
  };

  const firstName = "Pratham L";
  const lastName = "Gaikwad";

  return (
    <section className="hero">
      {/* Top Left Tags */}
      <motion.div 
        className="hero-tags-left"
        initial={motionEnabled ? { opacity: 0, x: -30 } : {}}
        animate={motionEnabled ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <span className="hero-tag">◉ ENGINEER.</span>
        <span className="hero-tag">DEVELOPER.</span>
        <span className="hero-tag">BUILDER.</span>
      </motion.div>

      {/* Top Right Location */}
      <motion.div 
        className="hero-tags-right"
        initial={motionEnabled ? { opacity: 0, x: 30 } : {}}
        animate={motionEnabled ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <span className="hero-tag">BASED IN INDIA ·</span>
        <span className="hero-tag">THINKING BEYOND</span>
      </motion.div>

      {/* Main Container - Split Layout */}
      <div className="hero-image-container">
        {/* LEFT SIDE - Name and Content */}
        <motion.div 
          className="hero-name-overlay"
          variants={motionEnabled ? container : {}}
          initial="hidden"
          animate="show"
        >
          <div className="hero-name-title">
            <motion.span 
              className="hero-first-name"
              variants={motionEnabled ? nameAnimation : {}}
              initial="hidden"
              animate="show"
            >
              {firstName.split('').map((letter, index) => (
                <motion.span
                  key={index}
                  custom={index}
                  variants={motionEnabled ? letterAnimation : {}}
                  initial="hidden"
                  animate="show"
                  className="hero-letter"
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              ))}
            </motion.span>
            <motion.span 
              className="hero-last-name"
              variants={motionEnabled ? nameAnimation : {}}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.3 }}
            >
              {lastName.split('').map((letter, index) => (
                <motion.span
                  key={index}
                  custom={index + firstName.length}
                  variants={motionEnabled ? letterAnimation : {}}
                  initial="hidden"
                  animate="show"
                  className="hero-letter"
                >
                  {letter}
                </motion.span>
              ))}
            </motion.span>
          </div>

          <div className="hero-bottom-content">
            <p className="hero-tagline">
              I build scalable products, develop IoT platforms, and automate cloud solutions—transforming complex challenges into elegant, real-world innovations that drive impact.
            </p>

            <div className="hero-cta-group">
              <a href="#projects" className="hero-cta-primary">
                <span>Explore my work</span>
                <FaArrowDown />
              </a>
              <a href="#contact" className="hero-cta-secondary">
                <span>Start a conversation</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 16L16 4M16 4H4M16 4V16" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </a>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE - Profile Image with Three.js Halftone Effect */}
        <motion.div 
          className="hero-image-wrapper"
          variants={motionEnabled ? imageVariant : {}}
          initial="hidden"
          animate="show"
        >
          <HalftoneImage imageUrl={images.profile} motionEnabled={motionEnabled} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
