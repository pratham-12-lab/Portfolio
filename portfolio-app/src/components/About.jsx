import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaMicrochip, FaCloud } from 'react-icons/fa';
import './About.css';

const About = ({ motionEnabled }) => {
  const [activePerspective, setActivePerspective] = useState('build');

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
          <h2 className="about-title">
            Technology is the <span className="italic">starting point.</span><br />
            People are the point.
          </h2>

          <p className="about-description">
            I'm a Computer Science Engineering student at The National Institute of Engineering, 
            with a systems-first mindset focused on building solutions that matter. 
            From winning project expos to developing award-winning IoT platforms, 
            I combine full-stack development, cloud engineering, and hardware integration 
            to create experiences that work.
          </p>

          <div className="perspective-selector">
            <p className="perspective-label">Choose a perspective:</p>
            <div className="perspective-buttons">
              {Object.keys(perspectives).map((key) => (
                <button
                  key={key}
                  className={`perspective-btn ${activePerspective === key ? 'active' : ''}`}
                  onClick={() => setActivePerspective(key)}
                >
                  {perspectives[key].title}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            className="perspective-content"
            key={activePerspective}
            initial={motionEnabled ? { opacity: 0, x: 20 } : {}}
            animate={motionEnabled ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4 }}
          >
            <div className="perspective-icon">
              {perspectives[activePerspective].icon}
            </div>
            <h3 className="perspective-title">{perspectives[activePerspective].title}</h3>
            <p className="perspective-description">{perspectives[activePerspective].description}</p>
            <div className="perspective-skills">
              {perspectives[activePerspective].skills.map((skill, index) => (
                <span key={index} className="skill-tag">{skill}</span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
