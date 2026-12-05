import { motion } from 'framer-motion';
import './MotionToggle.css';

const MotionToggle = ({ enabled, onToggle }) => {
  return (
    <button 
      className="motion-toggle"
      onClick={() => onToggle(!enabled)}
      aria-label={`Motion ${enabled ? 'enabled' : 'disabled'}. Click to ${enabled ? 'disable' : 'enable'}`}
    >
      <span className="motion-toggle-label">
        MOTION {enabled ? 'ON' : 'OFF'}
      </span>
    </button>
  );
};

export default MotionToggle;
