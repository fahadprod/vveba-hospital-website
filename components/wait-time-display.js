// components/WaitTimeDisplay.js
import { useState, useEffect } from 'react';

const WaitTimeDisplay = () => {
  const [waitTimes, setWaitTimes] = useState({});
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    const fetchWaitTimes = () => {
      // Mock wait times data
      const times = {
        emergency: Math.floor(Math.random() * 120) + 15,
        urgentCare: Math.floor(Math.random() * 60) + 5,
        pharmacy: Math.floor(Math.random() * 20) + 2
      };
      setWaitTimes(times);
      setLastUpdated(new Date().toLocaleTimeString());
    };

    fetchWaitTimes();
    const interval = setInterval(fetchWaitTimes, 300000); // Update every 5 minutes

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="wait-time-display">
      <div className="wait-time-container">
        <header className="wait-time-header">
          <h2 className="wait-time-title">Current Wait Times</h2>
          <p className="wait-time-subtitle">Real-time estimates for our facilities</p>
        </header>
        
        {lastUpdated && (
          <div className="wait-time-update">
            <span className="wait-time-update-label">Last updated:</span>
            <span className="wait-time-update-time">{lastUpdated}</span>
          </div>
        )}
        
        <div className="wait-time-cards">
          <div className="wait-time-card wait-time-card-emergency">
            <div className="wait-time-card-icon">🚑</div>
            <div className="wait-time-card-content">
              <h3 className="wait-time-card-title">Emergency Room</h3>
              <div className="wait-time-value">{waitTimes.emergency || '--'} min</div>
              <p className="wait-time-card-desc">Average wait time</p>
            </div>
            <div className="wait-time-card-status">
              {waitTimes.emergency > 60 ? 'Long Wait' : waitTimes.emergency > 30 ? 'Moderate Wait' : 'Short Wait'}
            </div>
          </div>

          <div className="wait-time-card wait-time-card-urgent">
            <div className="wait-time-card-icon">🏥</div>
            <div className="wait-time-card-content">
              <h3 className="wait-time-card-title">Urgent Care</h3>
              <div className="wait-time-value">{waitTimes.urgentCare || '--'} min</div>
              <p className="wait-time-card-desc">Average wait time</p>
            </div>
            <div className="wait-time-card-status">
              {waitTimes.urgentCare > 40 ? 'Long Wait' : waitTimes.urgentCare > 20 ? 'Moderate Wait' : 'Short Wait'}
            </div>
          </div>

          <div className="wait-time-card wait-time-card-pharmacy">
            <div className="wait-time-card-icon">💊</div>
            <div className="wait-time-card-content">
              <h3 className="wait-time-card-title">Pharmacy</h3>
              <div className="wait-time-value">{waitTimes.pharmacy || '--'} min</div>
              <p className="wait-time-card-desc">Average wait time</p>
            </div>
            <div className="wait-time-card-status">
              {waitTimes.pharmacy > 15 ? 'Busy' : waitTimes.pharmacy > 8 ? 'Moderate' : 'Quick Service'}
            </div>
          </div>
        </div>

        <div className="wait-time-info">
          <h3 className="wait-time-info-title">Wait Time Information</h3>
          <ul className="wait-time-info-list">
            <li className="wait-time-info-item">
              <span className="wait-time-info-icon">ℹ️</span>
              Times are estimates and may vary based on current patient volume
            </li>
            <li className="wait-time-info-item">
              <span className="wait-time-info-icon">⚠️</span>
              Critical cases are prioritized in emergency services
            </li>
            <li className="wait-time-info-item">
              <span className="wait-time-info-icon">📱</span>
              Check-in online to reduce your wait time
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WaitTimeDisplay;