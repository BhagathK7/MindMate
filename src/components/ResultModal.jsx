import { useEffect, useState } from 'react';
import { analyzeSentiment } from '../ml/sentiment';
import { generatePDF } from '../utils/generateReport';

export default function ResultModal({ answers, onClose }) {
  const [sentiment, setSentiment] = useState(null);
  const [score, setScore] = useState(0);
  const [severity, setSeverity] = useState('');

  useEffect(() => {
    const total = answers.reduce((sum, a) => sum + parseInt(a.value), 0);
    setScore(total);
    setSeverity(getSeverity(total));

    const fullText = answers.map((a, i) => `Q${i + 1}: ${a.text} - ${a.value}`).join('\n');
    analyzeSentiment(fullText).then(setSentiment);
  }, [answers]);

  function getSeverity(score) {
    if (score <= 4) return 'Minimal';
    if (score <= 9) return 'Mild';
    if (score <= 14) return 'Moderate';
    if (score <= 19) return 'Moderately Severe';
    return 'Severe';
  }

  function finalAdvice(sentimentLabel, score) {
    if (score >= 15 || sentimentLabel === 'Negative') {
      return 'Your responses and tone suggest significant distress. We recommend seeking help from a licensed mental health professional as soon as possible.';
    } else if (score >= 5) {
      return 'You may be experiencing mild symptoms. Monitor your mood and consider speaking with a counselor or therapist.';
    } else {
      return 'You appear to be in a positive mental state. Continue maintaining your well-being and seek help if anything changes.';
    }
  }

  return (
    <div className="modal-backdrop" style={{ background: 'rgba(0,0,0,0.7)', position: 'fixed', inset: 0, zIndex: 9999 }}>
      <div className="modal-content bg-light p-4 rounded shadow-lg text-dark mx-auto my-5" style={{ maxWidth: '600px' }}>
        <h2 className="mb-3 text-success fw-bold" style={{ fontFamily: 'Courier New, monospace' }}>Your Results</h2>
        <p><strong>Score:</strong> {score} ({severity})</p>
        {sentiment && (
          <p>
            <strong>Sentiment:</strong> {sentiment.label} ({(sentiment.score * 100).toFixed(1)}%)
          </p>
        )}

        <div className="text-start mt-4">
          <p><strong>Disclaimer:</strong> This is not a medical diagnosis. If you're experiencing severe distress, we strongly encourage speaking with a licensed mental health professional.</p>
        </div>

        <button
          className="btn btn-outline-success mt-3"
          onClick={() => generatePDF({
            score,
            severity,
            sentiment: sentiment?.label || 'Unknown',
            recommendation: finalAdvice(sentiment?.label || '', score)
          })}
        >
          Download Custom PDF Report
        </button>

        <div className="mt-4 d-flex justify-content-end">
          <button className="btn btn-outline-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
