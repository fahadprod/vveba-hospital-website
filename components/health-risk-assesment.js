// components/HealthRiskAssessment.js
import { useState } from 'react';

const HealthRiskAssessment = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  const questions = [
    {
      question: "What is your age?",
      type: "number",
      options: []
    },
    {
      question: "Do you smoke?",
      type: "boolean",
      options: ["Yes", "No"]
    },
    {
      question: "How often do you exercise?",
      type: "multiple",
      options: ["Daily", "Weekly", "Monthly", "Rarely", "Never"]
    },
    {
      question: "Do you have a family history of heart disease?",
      type: "boolean",
      options: ["Yes", "No"]
    },
    {
      question: "How would you describe your diet?",
      type: "multiple",
      options: ["Mostly healthy", "Balanced", "Sometimes unhealthy", "Mostly unhealthy"]
    },
    {
      question: "Do you have high blood pressure?",
      type: "boolean",
      options: ["Yes", "No", "Not sure"]
    }
  ];

  const handleAnswer = (answer) => {
    const newAnswers = { ...answers, [currentQuestion]: answer };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateRisk(newAnswers);
    }
  };

  const calculateRisk = (answers) => {
    // Mock risk calculation
    let riskScore = 0;
    
    if (answers[0] > 50) riskScore += 2;
    if (answers[1] === "Yes") riskScore += 3;
    if (answers[2] === "Never" || answers[2] === "Rarely") riskScore += 2;
    if (answers[3] === "Yes") riskScore += 1;
    if (answers[4] === "Sometimes unhealthy") riskScore += 1;
    if (answers[4] === "Mostly unhealthy") riskScore += 2;
    if (answers[5] === "Yes") riskScore += 2;

    let riskLevel = 'Low';
    if (riskScore >= 8) riskLevel = 'High';
    else if (riskScore >= 4) riskLevel = 'Moderate';

    setResults({
      riskLevel,
      riskScore,
      recommendations: [
        riskLevel === 'High' ? 'Schedule a comprehensive health checkup soon' : 'Maintain regular checkups',
        'Consider lifestyle modifications based on your risk factors',
        'Discuss family history with your doctor during your next visit',
        riskScore > 3 ? 'Focus on improving diet and exercise habits' : 'Continue maintaining healthy habits',
        'Monitor your blood pressure regularly'
      ]
    });
  };

  const restartAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResults(null);
  };

  if (results) {
    return (
      <div className="health-risk-assessment">
        <div className="health-risk-container">
          <header className="health-risk-header">
            <h2 className="health-risk-title">Health Risk Assessment Results</h2>
            <p className="health-risk-subtitle">Based on your responses</p>
          </header>
          
          <div className="health-risk-results">
            <div className={`health-risk-level health-risk-level-${results.riskLevel.toLowerCase()}`}>
              <div className="health-risk-level-icon">
                {results.riskLevel === 'High' ? '⚠️' : results.riskLevel === 'Moderate' ? '📋' : '✅'}
              </div>
              <h3 className="health-risk-level-title">{results.riskLevel} Risk</h3>
              <p className="health-risk-level-score">Score: {results.riskScore}/12</p>
              <p className="health-risk-level-desc">
                {results.riskLevel === 'High' 
                  ? 'Consider consulting with a healthcare provider' 
                  : results.riskLevel === 'Moderate'
                  ? 'Maintain healthy habits and monitor your health'
                  : 'Keep up the good work with your healthy lifestyle'}
              </p>
            </div>
            
            <div className="health-risk-recommendations">
              <h4 className="health-risk-recommendations-title">Personalized Recommendations</h4>
              <ul className="health-risk-recommendations-list">
                {results.recommendations.map((rec, index) => (
                  <li key={index} className="health-risk-recommendations-item">
                    <span className="health-risk-recommendations-icon">📌</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
            
            <button 
              onClick={restartAssessment}
              className="health-risk-btn health-risk-btn-primary"
            >
              Start New Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="health-risk-assessment">
      <div className="health-risk-container">
        <header className="health-risk-header">
          <h2 className="health-risk-title">Health Risk Assessment</h2>
          <p className="health-risk-subtitle">Answer a few questions to assess your health risks</p>
        </header>
        
        <div className="health-risk-progress">
          <div className="health-risk-progress-bar">
            <div 
              className="health-risk-progress-fill"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
          <div className="health-risk-progress-text">
            Question {currentQuestion + 1} of {questions.length}
          </div>
        </div>

        <div className="health-risk-question">
          <h3 className="health-risk-question-text">{questions[currentQuestion].question}</h3>
          
          {questions[currentQuestion].type === "number" ? (
            <div className="health-risk-input-group">
              <input
                type="number"
                onChange={(e) => handleAnswer(parseInt(e.target.value))}
                placeholder="Enter your age"
                className="health-risk-input"
                min="1"
                max="120"
              />
              <button 
                onClick={() => handleAnswer(parseInt(document.querySelector('.health-risk-input').value))}
                className="health-risk-btn health-risk-btn-primary"
              >
                Continue
              </button>
            </div>
          ) : (
            <div className="health-risk-options">
              {questions[currentQuestion].options.map(option => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  className="health-risk-option-btn"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HealthRiskAssessment;