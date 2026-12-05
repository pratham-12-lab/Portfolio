import { motion } from 'framer-motion';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa';
import './Contact.css';

const Contact = ({ motionEnabled }) => {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-label">08 / LET'S CONNECT</div>
        
        <motion.div
          className="contact-content"
          initial={motionEnabled ? { opacity: 0, y: 30 } : {}}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="contact-title">
            Something great starts with a <span className="italic">hello.</span>
          </h2>

          <p className="contact-description">
            Whether you have a project in mind, want to collaborate, or just want to chat about 
            technology, IoT, or full-stack development, I'd love to hear from you.
          </p>

          <div className="contact-methods">
            <motion.a 
              href="mailto:prathamlmysore2005@gmail.com"
              className="contact-method primary"
              whileHover={motionEnabled ? { scale: 1.05 } : {}}
              whileTap={motionEnabled ? { scale: 0.95 } : {}}
            >
              <div className="method-icon">
                <MdEmail size={24} />
              </div>
              <div className="method-info">
                <div className="method-label">Email</div>
                <div className="method-value">prathamlmysore2005@gmail.com</div>
              </div>
              <FaArrowRight size={20} className="method-arrow" />
            </motion.a>

            <motion.a 
              href="tel:+919019879123"
              className="contact-method"
              whileHover={motionEnabled ? { scale: 1.05 } : {}}
              whileTap={motionEnabled ? { scale: 0.95 } : {}}
            >
              <div className="method-icon">
                <MdPhone size={24} />
              </div>
              <div className="method-info">
                <div className="method-label">Phone</div>
                <div className="method-value">+91 9019879123</div>
              </div>
              <FaArrowRight size={20} className="method-arrow" />
            </motion.a>

            <div className="contact-method location">
              <div className="method-icon">
                <MdLocationOn size={24} />
              </div>
              <div className="method-info">
                <div className="method-label">Location</div>
                <div className="method-value">Mysore, India</div>
              </div>
            </div>
          </div>

          <div className="contact-social">
            <p className="social-label">Find me on</p>
            <div className="social-links">
              <motion.a 
                href="https://github.com/pratham-12-lab"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                whileHover={motionEnabled ? { y: -5 } : {}}
                aria-label="GitHub Profile"
              >
                <FaGithub size={28} />
                <span>GitHub</span>
              </motion.a>
              
              <motion.a 
                href="https://linkedin.com/in/pratham-l-gaikwad-a0940832b"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                whileHover={motionEnabled ? { y: -5 } : {}}
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin size={28} />
                <span>LinkedIn</span>
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.footer
          className="footer"
          initial={motionEnabled ? { opacity: 0 } : {}}
          whileInView={motionEnabled ? { opacity: 1 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="footer-content">
            <p className="footer-text">
              © {new Date().getFullYear()} Pratham L Gaikwad. Building scalable solutions with Software ⚡ Cloud ☁️ IoT 🌐
            </p>
            <p className="footer-tagline">
              Designed & Developed with passion in Mysore
            </p>
          </div>
        </motion.footer>
      </div>
    </section>
  );
};

export default Contact;
