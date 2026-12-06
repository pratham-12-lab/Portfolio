import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaMicrochip, FaCloud } from 'react-icons/fa';
import './About.css';

const About = ({ motionEnabled }) => {
  const [activePerspective, setActivePerspective] = useState('build');
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  const perspectives = {
    build: {
      icon: <FaCode size={32} />,
      title: 'Build',
      description: 'Creating scalable web applications with the MERN stack, crafting intuitive user interfaces, and architecting robust backend systems that power real-world solutions.',
      skills: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs']
    },
    iot: {
      icon: <FaMicrochip size={32} />,
      title: 'Connect',
      description: 'Designing cloud-connected hardware systems, developing edge computing solutions, and building IoT platforms that bridge the physical and digital worlds.',
      skills: ['Arduino', 'ThingSpeak', 'Serial Communication', 'Sensor Integration', 'Real-time Telemetry']
    },
    devops: {
      icon: <FaCloud size={32} />,
      title: 'Deploy',
      description: 'Automating cloud infrastructure, containerizing applications, implementing CI/CD pipelines, and ensuring reliable, scalable deployments across AWS and modern DevOps tools.',
      skills: ['AWS', 'Docker', 'Jenkins', 'Linux', 'CI/CD']
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-label">02 / THE PERSON</div>
        
        <motion.div 
          className="about-content"
          initial={motionEnabled ? { opacity: 0, y: 30 } : {}}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="about-title"
            initial={motionEnabled ? { opacity: 0, y: 20 } : {}}
            whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Technology is the <span className="italic gradient-text">starting point.</span><br />
            People are the <span className="italic gradient-text">point.</span>
          </motion.h2>

          <motion.p 
            className="about-description"
            initial={motionEnabled ? { opacity: 0, y: 20 } : {}}
            whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            I'm a Computer Science Engineering student at The National Institute of Engineering, 
            with a systems-first mindset focused on building solutions that matter. 
            From winning project expos to developing award-winning IoT platforms, 
            I combine full-stack development, cloud engineering, and hardware integration 
            to create experiences that work.
          </motion.p>

          <motion.div 
            className="perspective-selector"
            initial={motionEnabled ? { opacity: 0, y: 20 } : {}}
            whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="perspective-label">Choose a perspective:</p>
            <div className="perspective-buttons">
              {Object.keys(perspectives).map((key, index) => (
                <motion.button
                  key={key}
                  className={`perspective-btn ${activePerspective === key ? 'active' : ''}`}
                  onClick={() => setActivePerspective(key)}
                  whileHover={motionEnabled ? { scale: 1.05, y: -2 } : {}}
                  whileTap={motionEnabled ? { scale: 0.95 } : {}}
                  initial={motionEnabled ? { opacity: 0, y: 20 } : {}}
                  whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                >
                  {perspectives[key].title}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="perspective-card-wrapper"
            onMouseMove={handleMouseMove}
            initial={motionEnabled ? { opacity: 0, y: 30 } : {}}
            whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div
              className="cursor-spotlight"
              style={{
                left: `${cursorPosition.x}px`,
                top: `${cursorPosition.y}px`,
              }}
            />
            
            <motion.div 
              className="perspective-content"
              key={activePerspective}
              initial={motionEnabled ? { opacity: 0, scale: 0.95, rotateY: -5 } : {}}
              animate={motionEnabled ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut" }}
              whileHover={motionEnabled ? { 
                scale: 1.02,
                rotateY: 2,
                z: 50,
                transition: { duration: 0.3 }
              } : {}}
            >
              <div className="perspective-corner-tl"></div>
              <div className="perspective-corner-tr"></div>
              <div className="perspective-corner-bl"></div>
              <div className="perspective-corner-br"></div>
              
              <motion.div 
                className="perspective-icon"
                initial={motionEnabled ? { scale: 0, rotate: -180 } : {}}
                animate={motionEnabled ? { scale: 1, rotate: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
                whileHover={motionEnabled ? { 
                  rotate: 360,
                  scale: 1.1,
                  transition: { duration: 0.6 }
                } : {}}
              >
                {perspectives[activePerspective].icon}
              </motion.div>
              
              <motion.h3 
                className="perspective-title"
                initial={motionEnabled ? { opacity: 0, y: 10 } : {}}
                animate={motionEnabled ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                {perspectives[activePerspective].title}
              </motion.h3>
              
              <motion.p 
                className="perspective-description"
                initial={motionEnabled ? { opacity: 0, y: 10 } : {}}
                animate={motionEnabled ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                {perspectives[activePerspective].description}
              </motion.p>
              
              <motion.div 
                className="perspective-skills"
                initial={motionEnabled ? { opacity: 0 } : {}}
                animate={motionEnabled ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                {perspectives[activePerspective].skills.map((skill, index) => (
                  <motion.span 
                    key={index} 
                    className="skill-tag"
                    initial={motionEnabled ? { opacity: 0, scale: 0 } : {}}
                    animate={motionEnabled ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                    whileHover={motionEnabled ? { 
                      scale: 1.1, 
                      y: -2,
                      transition: { duration: 0.2 }
                    } : {}}
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
              
              <div className="perspective-glow"></div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
