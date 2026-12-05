import { motion } from 'framer-motion';
import { 
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiJavascript, 
  SiHtml5, SiBootstrap, SiDocker, 
  SiLinux, SiGit, SiGithub, SiArduino, SiSpring, SiMysql, SiPython
} from 'react-icons/si';
import { FaAws, FaJenkins, FaCss3Alt, FaJava, FaDatabase } from 'react-icons/fa';
import { MdStorage } from 'react-icons/md';
import './Skills.css';

const Skills = ({ motionEnabled }) => {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: [
        { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
        { name: 'Python', icon: <SiPython />, color: '#3776AB' },
        { name: 'SQL', icon: <FaDatabase />, color: '#4479A1' }
      ]
    },
    {
      category: 'Frontend',
      skills: [
        { name: 'React', icon: <SiReact />, color: '#61DAFB' },
        { name: 'HTML5', icon: <SiHtml5 />, color: '#E34F26' },
        { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572B6' },
        { name: 'Bootstrap', icon: <SiBootstrap />, color: '#7952B3' }
      ]
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js', icon: <SiNodedotjs />, color: '#339933' },
        { name: 'Express', icon: <SiExpress />, color: '#000000' },
        { name: 'Spring', icon: <SiSpring />, color: '#6DB33F' }
      ]
    },
    {
      category: 'Database',
      skills: [
        { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
        { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' }
      ]
    },
    {
      category: 'DevOps & Cloud',
      skills: [
        { name: 'AWS', icon: <FaAws />, color: '#FF9900' },
        { name: 'Docker', icon: <SiDocker />, color: '#2496ED' },
        { name: 'Jenkins', icon: <FaJenkins />, color: '#D24939' },
        { name: 'Linux', icon: <SiLinux />, color: '#FCC624' }
      ]
    },
    {
      category: 'Core Fundamentals',
      skills: [
        { name: 'OOP', icon: <MdStorage />, color: '#4A9EFF' },
        { name: 'Data Structures', icon: <MdStorage />, color: '#00F5FF' },
        { name: 'DBMS', icon: <FaDatabase />, color: '#9D4EDD' },
        { name: 'Operating System', icon: <SiLinux />, color: '#FCC624' },
        { name: 'Computer Network', icon: <MdStorage />, color: '#FF6B35' }
      ]
    },
    {
      category: 'Tools & Others',
      skills: [
        { name: 'Git', icon: <SiGit />, color: '#F05032' },
        { name: 'GitHub', icon: <SiGithub />, color: '#181717' },
        { name: 'Arduino', icon: <SiArduino />, color: '#00979D' }
      ]
    }
  ];

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-label">06 / TECH STACK</div>
        
        <motion.h2 
          className="section-title"
          initial={motionEnabled ? { opacity: 0, y: 30 } : {}}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Tools that build <span className="italic">the future.</span>
        </motion.h2>

        <div className="skills-container">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              className="skill-category"
              initial={motionEnabled ? { opacity: 0, y: 30 } : {}}
              whileInView={motionEnabled ? { opacity: 1, y: 0 } : {}}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
            >
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-item"
                    whileHover={motionEnabled ? { y: -5, scale: 1.05 } : {}}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="skill-icon" style={{ color: skill.color }}>
                      {skill.icon}
                    </div>
                    <span className="skill-name">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="skills-summary"
          initial={motionEnabled ? { opacity: 0 } : {}}
          whileInView={motionEnabled ? { opacity: 1 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p>
            Building scalable solutions by combining 
            <strong> Software ⚡</strong> 
            <strong> Cloud ☁️</strong> 
            <strong> IoT 🌐</strong>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
