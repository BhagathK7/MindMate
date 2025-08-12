import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import ResultModal from '../components/ResultModal';
import { generatePDF } from '../utils/generateReport';


export default function TestPage() {
  const [consentGiven, setConsentGiven] = useState(false);
  const navigate = useNavigate();

  const handleAccept = () => setConsentGiven(true);
  const handleDecline = () => navigate('/');

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{ background: 'var(--bg-color)', color: 'var(--text-color)' }}>
      {!consentGiven ? (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="p-5 rounded shadow-lg"
          style={{ background: '#74c69d', maxWidth: '600px', textAlign: 'center' }}
        >
          <h2 className="mb-3 fw-bold">Before You Begin</h2>
          <p className="mb-4">
            This self-check is based on the clinically backed PHQ-9 scale. It does not replace professional diagnosis.
            Your responses are private and not stored. If you're in crisis, please reach out to a mental health professional.
          </p>
          <div className="d-flex justify-content-around">
            <button onClick={handleDecline} className="btn btn-outline-danger">Decline</button>
            <button onClick={handleAccept} className="btn btn-success">Accept & Start</button>
          </div>
        </motion.div>
      ) : (
        <Questionnaire />
      )}
    </div>
  );
}

const questions = [
  'Little interest or pleasure in doing things?',
  'Feeling down, depressed, or hopeless?',
  'Trouble falling or staying asleep, or sleeping too much?',
  'Feeling tired or having little energy?',
  'Poor appetite or overeating?',
  'Feeling bad about yourself — or that you are a failure or have let yourself or your family down?',
  'Trouble concentrating on things, such as reading or watching television?',
  'Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you’ve been moving around a lot more than usual?',
  'Thoughts that you would be better off dead, or thoughts of hurting yourself in some way?',
];

const options = [
  { label: 'Not at all', value: 0 },
  { label: 'Several days', value: 1 },
  { label: 'More than half the days', value: 2 },
  { label: 'Nearly every day', value: 3 },
];

function Questionnaire() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (value) => {
    const updated = [...answers];
    updated[currentQuestion] = value;
    setAnswers(updated);
  };

  const next = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const prev = () => {
    if (currentQuestion > 0) setCurrentQuestion(prev => prev - 1);
  };

  return (
    <div className="container">
      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4 }}
            className="p-4"
          >
            <h3 className="mb-4">{questions[currentQuestion]}</h3>

            <div className="d-flex flex-column gap-3 mb-4">
              {options.map((opt, idx) => (
                <button
                  key={idx}
                  className={`btn ${answers[currentQuestion] === opt.value ? 'btn-success' : 'btn-outline-secondary'}`}
                  onClick={() => handleSelect(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="d-flex justify-content-between">
              <button onClick={prev} disabled={currentQuestion === 0} className="btn btn-outline-success">
                Back
              </button>
              <button
                onClick={next}
                disabled={answers[currentQuestion] === null}
                className="btn btn-success"
              >
                {currentQuestion === questions.length - 1 ? 'Submit' : 'Next'}
              </button>
            </div>

            <div className="mt-4 text-muted">Progress: {currentQuestion + 1} / {questions.length}</div>
          </motion.div>
        ) : (
          <ResultModal
            answers={questions.map((q, i) => ({ text: q, value: answers[i] }))}
            onClose={() => {
              setShowResult(false);
              setAnswers(Array(questions.length).fill(null));
              setCurrentQuestion(0);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
