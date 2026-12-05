import { useState } from 'react';
import { motion } from 'framer-motion';
import './HowIWork.css';

const HowIWork = ({ motionEnabled }) => {
  const [activeTab, setActiveTab] = useState('fullstack');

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
            <button
              key={key}
              className={`tab-btn ${activeTab === key ? 'active' : ''}`}
              onClick={() => setActiveTab(key)}
            >
              {disciplines[key].title}
            </button>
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
                className="step-card"
                initial={motionEnabled ? { opacity: 0, x: -20 } : {}}
                animate={motionEnabled ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="step-number">{(index + 1).toString().padStart(2, '0')}</div>
                <h4 className="step-phase">{step.phase}</h4>
                <p className="step-description">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowIWork;
