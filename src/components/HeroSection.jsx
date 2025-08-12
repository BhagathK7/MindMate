import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 text-center px-3"
      style={{ background: 'var(--bg-color)', color: 'var(--text-color)' }}>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="fw-bold mb-3"
        style={{
          fontSize: '3.5rem',
          fontWeight: 800,
          background: 'linear-gradient(90deg, var(--green-bright), var(--green-light), var(--green-verylight))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        MindMate
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="mb-5"
        style={{ fontSize: '1.25rem', maxWidth: '700px', color: 'var(--text-color)' }}
      >
        Your Mental Wellness Starts Here — a safe, private space to reflect, check in, and care for your mind.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/test')}
        className="btn px-5 py-3 shadow"
        style={{
          backgroundColor: 'var(--btn-color)',
          color: '#fff',
          border: 'none',
          borderRadius: '50px',
          fontWeight: '600',
          fontSize: '1.1rem'
        }}
      >
        Begin Self-Check →
      </motion.button>
    </div>
  );
}
