// components/PatientPortal.js
import { useState } from 'react';

const PatientPortal = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [activeTab, setActiveTab] = useState('records');
  const [loginError, setLoginError] = useState('');

  const medicalRecords = [
    { id: 1, date: '2024-01-15', type: 'Blood Test', doctor: 'Dr. Smith', summary: 'Normal results', details: 'Complete blood count showed all parameters within normal range.' },
    { id: 2, date: '2024-02-20', type: 'X-Ray', doctor: 'Dr. Johnson', summary: 'No fractures detected', details: 'Chest X-ray showed clear lungs and no bone abnormalities.' },
    { id: 3, date: '2024-03-10', type: 'Consultation', doctor: 'Dr. Lee', summary: 'Routine checkup', details: 'Patient reported feeling well. Blood pressure slightly elevated at 130/85.' }
  ];

  const appointments = [
    { id: 1, date: '2024-04-15', time: '10:00 AM', doctor: 'Dr. Smith', department: 'Cardiology', location: 'Main Hospital, Room 302' },
    { id: 2, date: '2024-05-20', time: '02:30 PM', doctor: 'Dr. Brown', department: 'Pediatrics', location: 'Children\'s Wing, Room 105' }
  ];

  const prescriptions = [
    { id: 1, name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', prescribed: '2024-01-15', refills: 3, doctor: 'Dr. Smith' },
    { id: 2, name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily', prescribed: '2024-02-20', refills: 2, doctor: 'Dr. Johnson' }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    
    // Mock login validation
    if (loginData.email && loginData.password) {
      if (loginData.email === 'patient@example.com' && loginData.password === 'password123') {
        setIsLoggedIn(true);
      } else {
        setLoginError('Invalid email or password. Please try again.');
      }
    } else {
      setLoginError('Please enter both email and password.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ email: '', password: '' });
    setActiveTab('records');
  };

  if (!isLoggedIn) {
    return (
      <div className="patient-portal">
        <div className="patient-portal-login-container">
          <div className="patient-portal-login-image">
            {/* Using a placeholder from Unsplash - you can replace with actual image URL */}
            <div 
              className="patient-portal-login-bg"
              style={{ 
                backgroundImage: "url('https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80')" 
              }}
            ></div>
          </div>
          
          <div className="patient-portal-login-form">
            <h2 className="patient-portal-login-title">Patient Portal Login</h2>
            <p className="patient-portal-login-subtitle">Access your medical records and appointments</p>
            <small>Email: patient@example.com</small><br/>
            <small>Password: password123</small>
            <br/>
            <br/>
            
            <form onSubmit={handleLogin} className="patient-portal-form">
              <div className="patient-portal-form-group">
                <label htmlFor="email" className="patient-portal-form-label">Email Address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  className="patient-portal-form-input"
                  required
                />
              </div>
              
              <div className="patient-portal-form-group">
                <label htmlFor="password" className="patient-portal-form-label">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="patient-portal-form-input"
                  required
                />
              </div>
              
              {loginError && <div className="patient-portal-error">{loginError}</div>}
              
              <button type="submit" className="patient-portal-btn patient-portal-btn-primary patient-portal-btn-full">
                Login to Portal
              </button>
              
              <div className="patient-portal-login-links">
                <a href="#forgot" className="patient-portal-link">Forgot Password?</a>
                <a href="#register" className="patient-portal-link">New Patient Registration</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="patient-portal">
      <div className="patient-portal-dashboard">
        <header className="patient-portal-header">
          <h2 className="patient-portal-welcome">Welcome to Your Patient Portal</h2>
          <button 
            onClick={handleLogout}
            className="patient-portal-btn patient-portal-btn-secondary"
          >
            Logout
          </button>
        </header>
        
        <div className="patient-portal-tabs">
          <button 
            className={`patient-portal-tab ${activeTab === 'records' ? 'patient-portal-tab-active' : ''}`}
            onClick={() => setActiveTab('records')}
          >
            <span className="patient-portal-tab-icon">📋</span>
            Medical Records
          </button>
          <button 
            className={`patient-portal-tab ${activeTab === 'appointments' ? 'patient-portal-tab-active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            <span className="patient-portal-tab-icon">📅</span>
            Appointments
          </button>
          <button 
            className={`patient-portal-tab ${activeTab === 'prescriptions' ? 'patient-portal-tab-active' : ''}`}
            onClick={() => setActiveTab('prescriptions')}
          >
            <span className="patient-portal-tab-icon">💊</span>
            Prescriptions
          </button>
        </div>

        <div className="patient-portal-content">
          {activeTab === 'records' && (
            <div className="patient-portal-section">
              <h3 className="patient-portal-section-title">Medical Records</h3>
              <div className="patient-portal-records-list">
                {medicalRecords.map((record) => (
                  <div key={record.id} className="patient-portal-record-card">
                    <div className="patient-portal-record-header">
                      <h4 className="patient-portal-record-type">{record.type}</h4>
                      <span className="patient-portal-record-date">{record.date}</span>
                    </div>
                    <div className="patient-portal-record-details">
                      <p className="patient-portal-record-doctor">Doctor: {record.doctor}</p>
                      <p className="patient-portal-record-summary">{record.summary}</p>
                    </div>
                    <button className="patient-portal-btn patient-portal-btn-secondary patient-portal-btn-sm">
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div className="patient-portal-section">
              <h3 className="patient-portal-section-title">Upcoming Appointments</h3>
              <div className="patient-portal-appointments-list">
                {appointments.map((appt) => (
                  <div key={appt.id} className="patient-portal-appointment-card">
                    <div className="patient-portal-appointment-header">
                      <h4 className="patient-portal-appointment-department">{appt.department}</h4>
                      <span className="patient-portal-appointment-date">{appt.date} at {appt.time}</span>
                    </div>
                    <div className="patient-portal-appointment-details">
                      <p className="patient-portal-appointment-doctor">Doctor: {appt.doctor}</p>
                      <p className="patient-portal-appointment-location">Location: {appt.location}</p>
                    </div>
                    <div className="patient-portal-appointment-actions">
                      <button className="patient-portal-btn patient-portal-btn-secondary patient-portal-btn-sm">
                        Reschedule
                      </button>
                      <button className="patient-portal-btn patient-portal-btn-danger patient-portal-btn-sm">
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'prescriptions' && (
            <div className="patient-portal-section">
              <h3 className="patient-portal-section-title">Current Prescriptions</h3>
              <div className="patient-portal-prescriptions-list">
                {prescriptions.map((prescription) => (
                  <div key={prescription.id} className="patient-portal-prescription-card">
                    <div className="patient-portal-prescription-header">
                      <h4 className="patient-portal-prescription-name">{prescription.name}</h4>
                      <span className="patient-portal-prescription-dosage">{prescription.dosage}</span>
                    </div>
                    <div className="patient-portal-prescription-details">
                      <p>Frequency: {prescription.frequency}</p>
                      <p>Prescribed: {prescription.prescribed}</p>
                      <p>Refills remaining: {prescription.refills}</p>
                      <p>Prescribing Doctor: {prescription.doctor}</p>
                    </div>
                    <button className="patient-portal-btn patient-portal-btn-primary patient-portal-btn-sm">
                      Request Refill
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientPortal;