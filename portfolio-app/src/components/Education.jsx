import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaGraduationCap, FaTrophy } from 'react-icons/fa';
import './Education.css';

const Education = ({ motionEnabled }) => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const timeline = [
    {
      year: '2020 - 2021',
      degree: '10th Standard',
      institution: 'Ramarishna VidyaKendra',
      location: 'Mysore',
      score: '77.20%',
      type: 'school'
    },
    {
      year: '2021 - 2024',
      degree: 'Diploma in Computer Science and Engineering',
      institution: 'Vidyavardhaka Polytechnic',
      location: 'Mysore',
      score: 'CGPA: 9.40',
      type: 'diploma',
      highlight: true
    },
    {
      year: '2024 - 2027',
      degree: 'Bachelor of Engineering',
      institution: 'The National Institute of Engineering',
      location: 'Mysore',
      score: 'CGPA: 7.86',
      type: 'engineering',
      current: true
    }
  ];

  const handleMouseMove = (e, index) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <section className="education section" id="education">
      <div className="container">
        <div className="section-label">05 / EDUCATION JOURNEY</div>
        
        <motion.h2 
          className="section-title"
          initial={motionEnabled ? { opacity: 0, y: 30 } : {}}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          From foundations to <span className="italic">engineering.</span>
        </motion.h2>

        <div className="timeline">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              className={`timeline-item ${item.highlight ? 'highlight' : ''} ${item.current ? 'current' : ''} ${hoveredItem === index ? 'hovered' : ''}`}
              initial={motionEnabled ? { opacity: 0, x: -50 } : {}}
              whileInView={motionEnabled ? { opacity: 1, x: 0 } : {}}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={motionEnabled ? { 
                x: 10,
                transition: { duration: 0.3 }
              } : {}}
              onMouseEnter={() => setHoveredItem(index)}
              onMouseLeave={() => setHoveredItem(null)}
              onMouseMove={(e) => handleMouseMove(e, index)}
            >
              <div className="timeline-marker">
                <motion.div 
                  className="marker-dot"
                  whileHover={{ scale: 1.3, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="marker-line"></div>
              </div>
              
              <motion.div 
                className="timeline-content"
                whileHover={motionEnabled ? { 
                  scale: 1.02,
                  rotateY: 2,
                  transition: { duration: 0.3 }
                } : {}}
              >
                {/* Cursor spotlight */}
                {hoveredItem === index && (
                  <div 
                    className="timeline-spotlight"
                    style={{
                      left: `${mousePosition.x}px`,
                      top: `${mousePosition.y}px`,
                    }}
                  />
                )}

                <motion.div 
                  className="timeline-year"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  {item.year}
                </motion.div>

                {item.current && (
                  <motion.span 
                    className="current-badge"
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  >
                    Currently Pursuing
                  </motion.span>
                )}

                <motion.h3 
                  className="timeline-degree"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                  >
                    <FaGraduationCap size={24} />
                  </motion.div>
                  {item.degree}
                </motion.h3>

                <p className="timeline-institution">{item.institution}</p>
                <p className="timeline-location">{item.location}</p>

                <motion.div 
                  className="timeline-score"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                >
                  {item.highlight && <FaTrophy size={16} />}
                  <span>{item.score}</span>
                </motion.div>

                {/* Decorative elements */}
                <div className="timeline-deco-line"></div>
                <div className="timeline-corner-accent"></div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
