

import { useEffect, useState } from 'react';

export default function ContactSection() {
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

  const helplines = [
    { name: 'iCall', number: '9152987821' },
    { name: 'AASRA', number: '91-9820466726' },
    { name: 'Vandrevala Foundation', number: '9999 666 555' },
  ];

  const sectionStyle = {
    background: isDarkMode ? '#121212' : '#ffffff',
    color: isDarkMode ? '#f2f2f2' : '#1a1a1a',
    transition: 'background 0.3s ease, color 0.3s ease',
    padding: '4rem 0',
  };

  const cardStyle = {
    background: isDarkMode ? '#1f1f1f' : '#f9f9f9',
    color: isDarkMode ? '#ddd' : '#333',
    border: `1px solid ${isDarkMode ? '#444' : '#ddd'}`,
  };

  return (
    <div id="contact" style={sectionStyle}>
      <div className="container text-center">
        <h2 className="mb-4 fw-bold" style={{ fontFamily: 'Courier New, monospace' }}>
          Reach Out Anytime
        </h2>

        <div className="row justify-content-center">
          {helplines.map((item, i) => (
            <div className="col-md-4 mb-3" key={i}>
              <div className="p-3 rounded shadow-sm" style={cardStyle}>
                <h5>{item.name}</h5>
                <p className="text">{item.number}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <button className="btn btn-outline-secondary">Give Feedback (Coming Soon)</button>
        </div>
      </div>
    </div>
  );
}
