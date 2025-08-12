
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function AboutSection() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const theme = document.body.getAttribute('data-theme');
      setIsDarkMode(theme === 'dark');
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    setIsDarkMode(document.body.getAttribute('data-theme') === 'dark');

    return () => observer.disconnect();
  }, []);

  const containerStyle = {
    background: isDarkMode ? '#111' : '#fafafa',
    color: isDarkMode ? '#e6e6e6' : '#1a1a1a',
    padding: '5rem 0',
  };

  const blockStyle = {
    padding: '2.5rem 0',
    borderBottom: isDarkMode ? '1px solid #333' : '1px solid #ddd',
    maxWidth: '800px',
    margin: '0 auto',
  };

  const titleStyle = {
    fontSize: '1.6rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    fontFamily: 'Courier New, monospace',
    color: isDarkMode ? '#f2f2f2' : '#222',
  };

  const textStyle = {
    fontSize: '1.1rem',
    lineHeight: '1.8',
    color: isDarkMode ? '#ccc' : '#444',
  };

  const sections = [
    {
      title: 'Your Privacy Comes First',
      content: `MindMate is 100% anonymous. No login, no account, no saved data. Everything happens right in your browser and vanishes when you close the tab.`,
    },
    {
      title: 'What is the PHQ-9?',
      content: `The PHQ-9 is a clinically validated mental health questionnaire used worldwide by professionals to screen for depression. It’s simple, effective, and backed by decades of research.`,
    },
    {
      title: 'More Than a Score',
      content: `Along with PHQ-9, MindMate uses soft AI sentiment analysis to understand your tone and give gentle reflections. This isn’t a diagnosis — just insight you can take or leave.`,
    },
    {
      title: 'Why Self-Check Matters',
      content: `Mental health isn't always visible. A self-check can help you understand your emotional state, notice patterns, and decide if you want to speak to someone.`,
    },
    {
      title: 'How It Works',
      content: `Just click “Begin Self-Check” on the homepage. You’ll be asked 9 simple questions. After that, you’ll get insights immediately. No pressure. No judgment. Retake it anytime.`,
    },
  ];

  return (
    <section id="about" style={containerStyle}>
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
          style={titleStyle}
        >
          About MindMate
        </motion.h2>

        {sections.map((section, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            style={blockStyle}
          >
            <h4 style={titleStyle}>{section.title}</h4>
            <p style={textStyle}>{section.content}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
