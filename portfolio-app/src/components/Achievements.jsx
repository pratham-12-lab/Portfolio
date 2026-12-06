import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaTrophy, FaAward, FaUsers, FaBullseye } from 'react-icons/fa';
import './Achievements.css';

const Achievements = ({ motionEnabled }) => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const achievements = [
    {
      icon: <FaTrophy />,
      title: 'Project Expo Winner',
      description: 'CrimeLens project won 1st place out of 70+ competing teams',
      metric: '70+',
      metricLabel: 'Teams Competed',
      color: 'gold'
    },
    {
      icon: <FaAward />,
      title: 'IoT Expo Runner-Up',
      description: 'PrintBridge secured 2nd place at IoT Project Expo 2026 (IIC, AICTE)',
      metric: '25',
      metricLabel: 'Teams Competed',
      color: 'silver'
    },
    {
      icon: <FaBullseye />,
      title: 'Major Projects Delivered',
      description: 'Successfully built and deployed 3 full-stack production applications',
      metric: '3',
      metricLabel: 'Live Projects',
      color: 'blue'
    },
    {
      icon: <FaUsers />,
      title: 'Team Collaboration',
      description: 'Actively contributed to team success by implementing key features and solving critical challenges across multiple projects',
      metric: '3+',
      metricLabel: 'Team Projects',
      color: 'purple'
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
    <section className="achievements section" id="achievements">
      <div className="container">
        <div className="section-label">07 / ACHIEVEMENTS & IMPACT</div>
        
        <motion.h2 
          className="section-title"
          initial={motionEnabled ? { opacity: 0, y: 30 } : {}}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Recognition follows <span className="italic">execution.</span>
        </motion.h2>

        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              className={`achievement-card ${achievement.color} ${hoveredCard === index ? 'hovered' : ''}`}
              initial={motionEnabled ? { opacity: 0, scale: 0.9, rotateY: -15 } : {}}
              whileInView={motionEnabled ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={motionEnabled ? { 
                scale: 1.05, 
                rotateY: 5,
                z: 50,
                transition: { duration: 0.3 }
              } : {}}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              onMouseMove={(e) => handleMouseMove(e, index)}
            >
              {/* Spotlight effect following cursor */}
              {hoveredCard === index && (
                <div 
                  className="card-spotlight"
                  style={{
                    left: `${mousePosition.x}px`,
                    top: `${mousePosition.y}px`,
                  }}
                />
              )}

              <motion.div 
                className="achievement-icon"
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.5 }}
              >
                {achievement.icon}
              </motion.div>
              
              <motion.div 
                className="achievement-metric"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <div className="metric-number">{achievement.metric}</div>
                <div className="metric-label">{achievement.metricLabel}</div>
              </motion.div>

              <h3 className="achievement-title">{achievement.title}</h3>
              <p className="achievement-description">{achievement.description}</p>

              {/* Decorative corner accent */}
              <div className="card-corner-accent"></div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="achievements-quote"
          initial={motionEnabled ? { opacity: 0 } : {}}
          whileInView={motionEnabled ? { opacity: 1 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <blockquote>
            "Success is achieved through effort, not by mere wishes."
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
