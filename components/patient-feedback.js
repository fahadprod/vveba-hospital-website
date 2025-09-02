// components/PatientFeedback.js
import { useState } from 'react';

const PatientFeedback = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [ratings, setRatings] = useState({});
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    "How would you rate the cleanliness of our facilities?",
    "How satisfied were you with the waiting time?",
    "How would you rate the doctor's communication?",
    "How satisfied were you with the nursing care?",
    "Overall, how would you rate your experience?"
  ];

  const handleRating = (questionIndex, rating) => {
    setRatings(prev => ({ ...prev, [questionIndex]: rating }));
    
    if (questionIndex < questions.length - 1) {
      setCurrentQuestion(questionIndex + 1);
    }
  };

  const submitFeedback = () => {
    if (Object.keys(ratings).length === questions.length) {
      setSubmitted(true);
      // Here you would typically send the data to your backend
      console.log('Feedback submitted:', { ratings, comments });
    }
  };

  if (submitted) {
    return (
      <div className="feedback-container">
        <div className="feedback-thankyou">
          <div className="thankyou-icon">✅</div>
          <h2 className="thankyou-title">Thank You for Your Feedback!</h2>
          <p className="thankyou-text">Your responses help us improve our services and provide better care to all our patients.</p>
          <button 
            onClick={() => { setCurrentQuestion(0); setRatings({}); setComments(''); setSubmitted(false); }}
            className="feedback-btn feedback-btn-primary"
          >
            Submit Another Feedback
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-container">
      <div className="feedback-header">
        <h2 className="feedback-title">Patient Feedback Survey</h2>
        <p className="feedback-subtitle">Your opinion helps us improve our services</p>
      </div>
      
      <div className="feedback-progress">
        <div className="progress-bar-container">
          <div 
            className="progress-bar"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
        <span className="progress-text">Question {currentQuestion + 1} of {questions.length}</span>
      </div>

      <div className="feedback-content">
        <h3 className="question-text">{questions[currentQuestion]}</h3>
        
        <div className="rating-scale">
          {[1, 2, 3, 4, 5].map(rating => (
            <button
              key={rating}
              className={`rating-btn ${ratings[currentQuestion] === rating ? 'selected' : ''}`}
              onClick={() => handleRating(currentQuestion, rating)}
            >
              {rating}
            </button>
          ))}
        </div>
        
        <div className="scale-labels">
          <span className="scale-label">Poor</span>
          <span className="scale-label">Excellent</span>
        </div>

        {currentQuestion === questions.length - 1 && ratings[currentQuestion] && (
          <div className="comments-section">
            <h4 className="comments-title">Additional Comments (Optional)</h4>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Share any additional feedback or suggestions..."
              rows="4"
              className="comments-textarea"
            />
          </div>
        )}
      </div>

      <div className="navigation-buttons">
        {currentQuestion > 0 && (
          <button 
            onClick={() => setCurrentQuestion(currentQuestion - 1)}
            className="feedback-btn feedback-btn-secondary"
          >
            ← Previous
          </button>
        )}
        
        {Object.keys(ratings).length === questions.length && (
          <button onClick={submitFeedback} className="feedback-btn feedback-btn-primary">
            Submit Feedback
          </button>
        )}
      </div>
    </div>
  );
};

export default PatientFeedback;