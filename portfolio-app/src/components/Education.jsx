import { motion } from 'framer-motion';
import { FaGraduationCap, FaTrophy } from 'react-icons/fa';
import './Education.css';

const Education = ({ motionEnabled }) => {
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
              className={`timeline-item ${item.highlight ? 'highlight' : ''} ${item.current ? 'current' : ''}`}
              initial={motionEnabled ? { opacity: 0, x: -50 } : {}}
              whileInView={motionEnabled ? { opacity: 1, x: 0 } : {}}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-marker">
                <div className="marker-dot"></div>
                <div className="marker-line"></div>
              </div>
              
              <div className="timeline-content">
                <div className="timeline-year">{item.year}</div>
                {item.current && <span className="current-badge">Currently Pursuing</span>}
                <h3 className="timeline-degree">
                  <FaGraduationCap size={24} />
                  {item.degree}
                </h3>
                <p className="timeline-institution">{item.institution}</p>
                <p className="timeline-location">{item.location}</p>
                <div className="timeline-score">
                  {item.highlight && <FaTrophy size={16} />}
                  <span>{item.score}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
