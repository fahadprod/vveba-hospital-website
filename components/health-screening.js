// components/HealthScreening.js
import { useState } from 'react';

const HealthScreening = () => {
  const [screeningData, setScreeningData] = useState({
    fever: false,
    cough: false,
    shortnessOfBreath: false,
    contactWithCovid: false,
    traveledRecently: false,
    symptomsDate: '',
    additionalInfo: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (field, value) => {
    setScreeningData(prev => ({ ...prev, [field]: value }));
  };

  const submitScreening = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Here you would typically send the data to your backend
    console.log('Screening submitted:', screeningData);
  };

  const resetScreening = () => {
    setSubmitted(false);
    setScreeningData({
      fever: false,
      cough: false,
      shortnessOfBreath: false,
      contactWithCovid: false,
      traveledRecently: false,
      symptomsDate: '',
      additionalInfo: ''
    });
  };

  if (submitted) {
    return (
      <div className="health-screening">
        <div className="screening-container">
          <header className="screening-header">
            <h2 className="screening-title">Pre-Visit Health Screening</h2>
            <p className="screening-subtitle">COVID-19 Precautionary Assessment</p>
          </header>
          
          <div className="screening-complete">
            <div className="complete-icon">✅</div>
            <h3 className="complete-title">Screening Complete</h3>
            <div className={`screening-result ${screeningData.fever || screeningData.cough || screeningData.shortnessOfBreath ? 'high-risk' : 'low-risk'}`}>
              <h4>{screeningData.fever || screeningData.cough || screeningData.shortnessOfBreath ? 'Further Evaluation Needed' : 'Clear for Visit'}</h4>
              <p>
                {screeningData.fever || screeningData.cough || screeningData.shortnessOfBreath 
                  ? 'Please contact our screening hotline before visiting. A staff member will reach out to you shortly.'
                  : 'You may proceed with your appointment. Please remember to wear a mask when visiting our facility.'
                }
              </p>
            </div>
            <div className="screening-actions">
              <button onClick={resetScreening} className="screening-btn screening-btn-secondary">
                Edit Responses
              </button>
              <button className="screening-btn screening-btn-primary">
                Contact Screening Hotline
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="health-screening">
      <div className="screening-container">
        <header className="screening-header">
          <h2 className="screening-title">Pre-Visit Health Screening</h2>
          <p className="screening-subtitle">COVID-19 Precautionary Assessment</p>
        </header>
        
        <form onSubmit={submitScreening} className="screening-form">
          <div className="screening-question">
            <label className="question-label">Do you currently have a fever (100.4°F/38°C or higher)?</label>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="fever"
                  checked={screeningData.fever === true}
                  onChange={() => handleInputChange('fever', true)}
                />
                <span className="radio-label">Yes</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="fever"
                  checked={screeningData.fever === false}
                  onChange={() => handleInputChange('fever', false)}
                />
                <span className="radio-label">No</span>
              </label>
            </div>
          </div>

          <div className="screening-question">
            <label className="question-label">Do you have a cough or shortness of breath?</label>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="cough"
                  checked={screeningData.cough === true}
                  onChange={() => handleInputChange('cough', true)}
                />
                <span className="radio-label">Yes</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="cough"
                  checked={screeningData.cough === false}
                  onChange={() => handleInputChange('cough', false)}
                />
                <span className="radio-label">No</span>
              </label>
            </div>
          </div>

          <div className="screening-question">
            <label className="question-label">Have you been in contact with someone with COVID-19 in the last 14 days?</label>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="contact"
                  checked={screeningData.contactWithCovid === true}
                  onChange={() => handleInputChange('contactWithCovid', true)}
                />
                <span className="radio-label">Yes</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="contact"
                  checked={screeningData.contactWithCovid === false}
                  onChange={() => handleInputChange('contactWithCovid', false)}
                />
                <span className="radio-label">No</span>
              </label>
            </div>
          </div>

          <div className="screening-question">
            <label className="question-label">Have you traveled internationally in the last 14 days?</label>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="traveled"
                  checked={screeningData.traveledRecently === true}
                  onChange={() => handleInputChange('traveledRecently', true)}
                />
                <span className="radio-label">Yes</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="traveled"
                  checked={screeningData.traveledRecently === false}
                  onChange={() => handleInputChange('traveledRecently', false)}
                />
                <span className="radio-label">No</span>
              </label>
            </div>
          </div>

          <div className="screening-question">
            <label className="question-label">When did your symptoms start?</label>
            <input
              type="date"
              value={screeningData.symptomsDate}
              onChange={(e) => handleInputChange('symptomsDate', e.target.value)}
              className="screening-input"
            />
          </div>

          <div className="screening-question">
            <label className="question-label">Additional information or symptoms:</label>
            <textarea
              value={screeningData.additionalInfo}
              onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
              placeholder="Describe any other symptoms or concerns..."
              rows="3"
              className="screening-textarea"
            />
          </div>

          <div className="screening-actions">
            <button type="submit" className="screening-btn screening-btn-primary">
              Submit Screening
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HealthScreening;