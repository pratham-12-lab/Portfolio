import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaExternalLinkAlt, FaTrophy } from 'react-icons/fa';
import images from '../config/images';
import './Projects.css';

const Projects = ({ motionEnabled }) => {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const featuredProjects = [
    {
      id: 1,
      category: 'AI / Web / Mobile',
      title: 'CrimeLens',
      subtitle: 'Intelligent Cybercrime Analysis & Complaint Drafting System',
      description: 'An integrated, dual-platform cybersecurity ecosystem protecting Indian citizens from digital financial fraud. Features AI-powered NLP pipeline with zero-shot classification using BART-MNLI model, multilingual support (English, Hindi, Kannada) for accessibility, and automatic legal mapping to BNS 2023 & IT Act 2000. Generates structured PDF complaints with legal precedents, includes real-time fraud pattern detection, and provides educational resources for digital safety awareness.',
      achievement: '🏆 Project Expo Winner (Out of 70 Teams)',
      tech: ['React', 'React Native', 'Node.js', 'MongoDB', 'BART-MNLI', 'PDFKit'],
      liveUrl: 'https://cyber-lens-pi.vercel.app/',
      thumbnail: images.crimelens,
      featured: true
    },
    {
      id: 2,
      category: 'IoT / Cloud / Full Stack',
      title: 'PrintBridge',
      subtitle: 'Cloud-to-Edge Remote Printing System (PaaS)',
      description: 'A three-layer hybrid IoT architecture spanning cloud, edge, and local systems for seamless remote printing. Reduced print latency to under 30 seconds with fault-tolerant edge agent, real-time ThingSpeak telemetry for monitoring, and Arduino-based hardware state machine. Integrated Razorpay payment gateway for transaction processing, Sharp library for image optimization, and built-in retry mechanisms ensuring 99.9% print success rate.',
      achievement: '🥈 2nd Runner-Up — IoT Project Expo 2026 (IIC, AICTE)',
      tech: ['Node.js', 'Express', 'Arduino', 'ThingSpeak', 'Razorpay', 'Sharp'],
      liveUrl: 'https://printbridge-by-vps.onrender.com/',
      thumbnail: images.printbridge,
      featured: true
    },
    {
      id: 3,
      category: 'Full Stack / Real-time',
      title: 'Job Portal',
      subtitle: 'Complete Full-Stack Recruitment Solution',
      description: 'Enterprise-grade platform revolutionizing job search and recruitment with smart matching algorithms connecting candidates to opportunities. Features secure resume uploads via Cloudinary CDN, real-time Socket.io communication for instant notifications, comprehensive role-based access control (Admin/Recruiter/Job Seeker), Redux Toolkit for optimized state management, and JWT authentication ensuring data security. Includes advanced filtering, application tracking, and recruiter dashboard with analytics.',
      tech: ['React', 'Redux Toolkit', 'Node.js', 'MongoDB', 'Socket.io', 'JWT'],
      liveUrl: 'https://job-portal-frontend-2du2.onrender.com/',
      thumbnail: images.jobportal,
      featured: true
    }
  ];

  const additionalProjects = [
    {
      id: 4,
      category: 'Full Stack / E-commerce',
      title: 'Rent_Ride',
      subtitle: 'Full-Stack Car Rental Platform',
      description: 'Modern car rental platform with dynamic scheduling system preventing double-bookings through intelligent date validation. Features secure Stripe payment integration for seamless transactions, comprehensive admin dashboard for fleet management with real-time availability tracking, booking history analytics, and automated email notifications. Built with responsive Ant Design components ensuring optimal user experience across all devices.',
      tech: ['React', 'Redux', 'Node.js', 'MongoDB', 'Stripe', 'Ant Design'],
      liveUrl: '#',
      featured: false
    }
  ];

  const handleMouseMove = (e, index) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  };

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-label">03 / SELECTED WORK</div>
        
        <motion.h2 
          className="projects-title"
          initial={motionEnabled ? { opacity: 0, y: 30 } : {}}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Ideas are a <span className="italic">start.</span><br />
          This is the work.
        </motion.h2>

        <div className="projects-grid">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`project-card featured ${hoveredProject === index ? 'hovered' : ''}`}
              initial={motionEnabled ? { opacity: 0, y: 50 } : {}}
              whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={motionEnabled ? { 
                y: -10,
                transition: { duration: 0.3 }
              } : {}}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              onMouseMove={(e) => handleMouseMove(e, index)}
            >
              {/* Cursor spotlight */}
              {hoveredProject === index && (
                <div 
                  className="project-spotlight"
                  style={{
                    left: `${mousePosition.x}px`,
                    top: `${mousePosition.y}px`,
                  }}
                />
              )}

              {/* Project Thumbnail */}
              <a 
                href={project.liveUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="project-thumbnail-link"
              >
                <motion.div 
                  className="project-thumbnail"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                >
                  <img 
                    src={project.thumbnail} 
                    alt={project.title}
                  />
                  <motion.div 
                    className="thumbnail-overlay"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <FaExternalLinkAlt size={32} />
                    </motion.div>
                    <span>View Live Demo</span>
                  </motion.div>
                </motion.div>
              </a>

              <div className="project-content">
                <div className="project-header">
                  <motion.span 
                    className="project-category"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  >
                    {project.category}
                  </motion.span>
                  {project.achievement && (
                    <motion.div 
                      className="project-achievement"
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    >
                      <FaTrophy size={16} />
                      <span>{project.achievement}</span>
                    </motion.div>
                  )}
                </div>

                <motion.h3 
                  className="project-title"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  {project.title}
                </motion.h3>
                
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <motion.span 
                      key={i} 
                      className="tech-tag"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.4 + (index * 0.1) + (i * 0.05) }}
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Decorative elements */}
                <div className="project-deco-line"></div>
                <div className="project-corner-accent"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Projects Section */}
        <motion.div
          className="additional-projects"
          initial={motionEnabled ? { opacity: 0, y: 30 } : {}}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="additional-title">Additional Projects</h3>
          <div className="additional-grid">
            {additionalProjects.map((project, index) => (
              <div key={project.id} className="project-card additional">
                <div className="project-header">
                  <span className="project-category">{project.category}</span>
                </div>

                <h4 className="project-title">{project.title}</h4>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="projects-note"
          initial={motionEnabled ? { opacity: 0 } : {}}
          whileInView={motionEnabled ? { opacity: 1 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p>More projects and deployed links coming soon. Building the next generation of solutions.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
