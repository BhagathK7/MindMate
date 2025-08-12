import { Link } from 'react-scroll';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [theme, setTheme] = useState('light'); 

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    document.body.classList.toggle('dark', theme === 'dark'); 
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <nav className="d-flex justify-content-between align-items-center px-4 py-3 position-fixed w-100"
      style={{ background: 'var(--bg-color)', zIndex: 1000 }}>
      
      <h1 className="fw-bold m-0" style={{ fontFamily: 'Courier New, monospace', color: 'var(--accent-color)' }}>
        MindMate
      </h1>

      <div className="d-flex align-items-center gap-4">
        <Link to="about" smooth duration={700} className="text-decoration-none fw-semibold" style={{ color: 'var(--text-color)', cursor: 'pointer' }}>About</Link>
        <Link to="contact" smooth duration={700} className="text-decoration-none fw-semibold" style={{ color: 'var(--text-color)', cursor: 'pointer' }}>Contact</Link>

        <button onClick={toggleTheme} className="btn btn-outline-secondary btn-sm">
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </div>
    </nav>
  );
}
