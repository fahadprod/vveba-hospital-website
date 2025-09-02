// components/MedicationReminder.js
import { useState } from 'react';

const MedicationReminder = () => {
  const [medications, setMedications] = useState([]);
  const [newMed, setNewMed] = useState({
    name: '',
    dosage: '',
    frequency: 'daily',
    time: '08:00'
  });

  const addMedication = () => {
    if (newMed.name && newMed.dosage) {
      setMedications([...medications, { ...newMed, id: Date.now() }]);
      setNewMed({ name: '', dosage: '', frequency: 'daily', time: '08:00' });
    }
  };

  const removeMedication = (id) => {
    setMedications(medications.filter(med => med.id !== id));
  };

  return (
    <div className="medication-reminder">
      <div className="medication-reminder-container">
        <header className="medication-reminder-header">
          <h2 className="medication-reminder-title">Medication Reminder</h2>
          <p className="medication-reminder-subtitle">Manage your medications and set reminders</p>
        </header>
        
        <div className="medication-reminder-content">
          <div className="medication-reminder-section">
            <h3 className="medication-reminder-section-title">Add New Medication</h3>
            <div className="medication-reminder-form">
              <div className="medication-reminder-form-group">
                <label className="medication-reminder-form-label">Medication Name</label>
                <input
                  type="text"
                  placeholder="Enter medication name"
                  value={newMed.name}
                  onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
                  className="medication-reminder-form-input"
                />
              </div>
              
              <div className="medication-reminder-form-group">
                <label className="medication-reminder-form-label">Dosage</label>
                <input
                  type="text"
                  placeholder="Enter dosage (e.g., 500mg)"
                  value={newMed.dosage}
                  onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })}
                  className="medication-reminder-form-input"
                />
              </div>
              
              <div className="medication-reminder-form-row">
                <div className="medication-reminder-form-group">
                  <label className="medication-reminder-form-label">Frequency</label>
                  <select
                    value={newMed.frequency}
                    onChange={(e) => setNewMed({ ...newMed, frequency: e.target.value })}
                    className="medication-reminder-form-select"
                  >
                    <option value="daily">Daily</option>
                    <option value="twice">Twice Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="as-needed">As Needed</option>
                  </select>
                </div>
                
                <div className="medication-reminder-form-group">
                  <label className="medication-reminder-form-label">Time</label>
                  <input
                    type="time"
                    value={newMed.time}
                    onChange={(e) => setNewMed({ ...newMed, time: e.target.value })}
                    className="medication-reminder-form-input"
                  />
                </div>
              </div>
              
              <button 
                onClick={addMedication}
                className="medication-reminder-btn medication-reminder-btn-primary"
              >
                Add Medication
              </button>
            </div>
          </div>

          <div className="medication-reminder-section">
            <h3 className="medication-reminder-section-title">Your Medications</h3>
            <div className="medication-reminder-list">
              {medications.length === 0 ? (
                <div className="medication-reminder-empty">
                  <p>No medications added yet</p>
                  <p className="medication-reminder-empty-sub">Add your first medication to get started</p>
                </div>
              ) : (
                medications.map(med => (
                  <div key={med.id} className="medication-reminder-card">
                    <div className="medication-reminder-card-header">
                      <h4 className="medication-reminder-card-name">{med.name}</h4>
                      <span className="medication-reminder-card-dosage">{med.dosage}</span>
                    </div>
                    <div className="medication-reminder-card-details">
                      <p className="medication-reminder-card-schedule">
                        <span className="medication-reminder-card-frequency">{med.frequency}</span> at <span className="medication-reminder-card-time">{med.time}</span>
                      </p>
                    </div>
                    <button 
                      onClick={() => removeMedication(med.id)}
                      className="medication-reminder-btn medication-reminder-btn-danger medication-reminder-btn-sm"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="medication-reminder-section">
            <h3 className="medication-reminder-section-title">Reminder Settings</h3>
            <div className="medication-reminder-settings">
              <div className="medication-reminder-setting">
                <label className="medication-reminder-checkbox">
                  <input type="checkbox" defaultChecked />
                  <span className="medication-reminder-checkbox-checkmark"></span>
                  Push Notifications
                </label>
              </div>
              
              <div className="medication-reminder-setting">
                <label className="medication-reminder-checkbox">
                  <input type="checkbox" defaultChecked />
                  <span className="medication-reminder-checkbox-checkmark"></span>
                  Email Reminders
                </label>
              </div>
              
              <div className="medication-reminder-setting">
                <label className="medication-reminder-checkbox">
                  <input type="checkbox" />
                  <span className="medication-reminder-checkbox-checkmark"></span>
                  SMS Alerts
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicationReminder;