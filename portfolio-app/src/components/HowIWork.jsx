import { useState } from 'react';
import { motion } from 'framer-motion';
import './HowIWork.css';

const HowIWork = ({ motionEnabled }) => {
  const [activeTab, setActiveTab] = useState('fullstack');
  const [hoveredStep, setHoveredStep] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const disciplines = {
    fullstack: {
      title: 'Full Stack Development',
      steps: [
        { phase: 'Architecture', description: 'Design scalable system architecture with clear separation of concerns' },
        { phase: 'Frontend', description: 'Build responsive, accessible UIs with React and modern CSS frameworks' },
        { phase: 'Backend', description: 'Develop robust APIs with Node.js, Express, and database optimization' },
        { phase: 'Integration', description: 'Connect all layers with secure authentication and real-time features' },
        { phase: 'Deploy', description: 'CI/CD pipelines, monitoring, and performance optimization' }
      ]
    },
    iot: {
      title: 'IoT & Hardware',
      steps: [
        { phase: 'Hardware Design', description: 'Select sensors, microcontrollers, and design circuit architecture' },
        { phase: 'Firmware', description: 'Program embedded systems with efficient, real-time logic' },
        { phase: 'Cloud Connect', description: 'Integrate MQTT, HTTP polling, and telemetry services' },
        { phase: 'Edge Computing', description: 'Build local processing agents for reduced latency' },
        { phase: 'Monitor', description: 'Real-time dashboards and alerting systems' }
      ]
    },
    devops: {
      title: 'DevOps & Cloud',
      steps: [
        { phase: 'Infrastructure', description: 'Set up cloud resources with AWS, containerize applications' },
        { phase: 'Automation', description: 'Create CI/CD pipelines with Jenkins, GitHub Actions' },
        { phase: 'Security', description: 'Implement access controls, secrets management, and compliance' },
        { phase: 'Monitoring', description: 'Set up logging, metrics, and alerting systems' },
        { phase: 'Optimize', description: 'Performance tuning, cost optimization, and scaling strategies' }
      ]
    }
  };

  const handleMouseMove = (e, index) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <section className="how-i-work section" id="how-i-work">
      <div className="container">
        <div className="section-label">04 / HOW I WORK</div>
        
        <motion.h2 
          className="section-title"
          initial={motionEnabled ? { opacity: 0, y: 30 } : {}}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Process meets <span className="italic">pragmatism.</span>
        </motion.h2>

        <div className="discipline-tabs">
          {Object.keys(disciplines).map((key) => (
            <motion.button
              key={key}
              className={`tab-btn ${activeTab === key ? 'active' : ''}`}
              onClick={() => setActiveTab(key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {disciplines[key].title}
            </motion.button>
          ))}
        </div>

        <motion.div 
          className="discipline-content"
          key={activeTab}
          initial={motionEnabled ? { opacity: 0, y: 20 } : {}}
          animate={motionEnabled ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <div className="steps-grid">
            {disciplines[activeTab].steps.map((step, index) => (
              <motion.div
                key={index}
                className={`step-card ${hoveredStep === index ? 'hovered' : ''}`}
                initial={motionEnabled ? { opacity: 0, x: -20 } : {}}
                animate={motionEnabled ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={motionEnabled ? { 
                  scale: 1.03,
                  rotateX: 5,
                  z: 50,
                  transition: { duration: 0.3 }
                } : {}}
                onMouseEnter={() => setHoveredStep(index)}
                onMouseLeave={() => setHoveredStep(null)}
                onMouseMove={(e) => handleMouseMove(e, index)}
              >
                {/* Spotlight effect */}
                {hoveredStep === index && (
                  <div 
                    className="step-spotlight"
                    style={{
                      left: `${mousePosition.x}px`,
                      top: `${mousePosition.y}px`,
                    }}
                  />
                )}

                <motion.div 
                  className="step-number"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  {(index + 1).toString().padStart(2, '0')}
                </motion.div>
                
                <h4 className="step-phase">{step.phase}</h4>
                <p className="step-description">{step.description}</p>

                {/* Progress bar decoration */}
                <div className="step-progress-bar">
                  <motion.div 
                    className="step-progress-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                  />
                </div>

                {/* Corner decoration */}
                <div className="step-corner-deco"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowIWork;
