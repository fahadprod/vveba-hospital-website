// components/AppointmentBooking.js
import { useState } from 'react';

const AppointmentBooking = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [step, setStep] = useState(1);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const departments = ['Cardiology', 'Pediatrics', 'Orthopedics', 'Dermatology', 'Neurology'];
  const doctors = {
    Cardiology: ['Dr. Smith', 'Dr. Johnson', 'Dr. Lee'],
    Pediatrics: ['Dr. Brown', 'Dr. Davis', 'Dr. Wilson'],
    Orthopedics: ['Dr. Miller', 'Dr. Taylor', 'Dr. Anderson'],
    Dermatology: ['Dr. Thomas', 'Dr. Jackson', 'Dr. White'],
    Neurology: ['Dr. Harris', 'Dr. Martin', 'Dr. Thompson']
  };
  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

  const handleBooking = () => {
    if (step === 1 && selectedDepartment) {
      setStep(2);
    } else if (step === 2 && selectedDoctor) {
      setStep(3);
    } else if (step === 3 && selectedDate && selectedTime) {
      // Complete booking
      console.log('Booking confirmed:', { selectedDepartment, selectedDoctor, selectedDate, selectedTime });
      setBookingConfirmed(true);
    }
  };

  const resetBooking = () => {
    setSelectedDepartment('');
    setSelectedDoctor('');
    setSelectedDate('');
    setSelectedTime('');
    setStep(1);
    setBookingConfirmed(false);
  };

  return (
    <div className="appointment-booking">
      <h2 className="appointment-booking-title">Book an Appointment</h2>
      
      {bookingConfirmed ? (
        <div className="appointment-booking-confirmation">
          <div className="appointment-booking-confirmation-icon">✅</div>
          <h3 className="appointment-booking-confirmation-title">Appointment Booked Successfully!</h3>
          <div className="appointment-booking-confirmation-details">
            <p><strong>Department:</strong> {selectedDepartment}</p>
            <p><strong>Doctor:</strong> {selectedDoctor}</p>
            <p><strong>Date:</strong> {selectedDate}</p>
            <p><strong>Time:</strong> {selectedTime}</p>
          </div>
          <button 
            onClick={resetBooking}
            className="appointment-booking-btn appointment-booking-btn-primary"
          >
            Book Another Appointment
          </button>
        </div>
      ) : (
        <>
          <div className="appointment-booking-steps">
            <div className={`appointment-booking-step ${step >= 1 ? 'appointment-booking-step-active' : ''}`}>
              <span className="appointment-booking-step-number">1</span>
              <span className="appointment-booking-step-label">Department</span>
            </div>
            <div className={`appointment-booking-step ${step >= 2 ? 'appointment-booking-step-active' : ''}`}>
              <span className="appointment-booking-step-number">2</span>
              <span className="appointment-booking-step-label">Doctor</span>
            </div>
            <div className={`appointment-booking-step ${step >= 3 ? 'appointment-booking-step-active' : ''}`}>
              <span className="appointment-booking-step-number">3</span>
              <span className="appointment-booking-step-label">Time</span>
            </div>
          </div>

          {step === 1 && (
            <div className="appointment-booking-step-content">
              <h3 className="appointment-booking-step-title">Select Department</h3>
              <div className="appointment-booking-department-grid">
                {departments.map(dept => (
                  <button
                    key={dept}
                    className={`appointment-booking-department-btn ${selectedDepartment === dept ? 'appointment-booking-btn-selected' : ''}`}
                    onClick={() => setSelectedDepartment(dept)}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="appointment-booking-step-content">
              <h3 className="appointment-booking-step-title">Select Doctor</h3>
              <p className="appointment-booking-selected-department">Department: {selectedDepartment}</p>
              <div className="appointment-booking-doctor-grid">
                {doctors[selectedDepartment]?.map(doctor => (
                  <button
                    key={doctor}
                    className={`appointment-booking-doctor-btn ${selectedDoctor === doctor ? 'appointment-booking-btn-selected' : ''}`}
                    onClick={() => setSelectedDoctor(doctor)}
                  >
                    <div className="appointment-booking-doctor-avatar">
                      {doctor.split(' ')[1].charAt(0)}
                    </div>
                    <span className="appointment-booking-doctor-name">{doctor}</span>
                    <span className="appointment-booking-doctor-specialty">{selectedDepartment}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="appointment-booking-step-content">
              <h3 className="appointment-booking-step-title">Select Date & Time</h3>
              <p className="appointment-booking-selected-doctor">Doctor: {selectedDoctor}</p>
              
              <div className="appointment-booking-date-section">
                <label htmlFor="appointment-date" className="appointment-booking-date-label">Select Date:</label>
                <input
                  id="appointment-date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="appointment-booking-date-input"
                />
              </div>
              
              <div className="appointment-booking-time-section">
                <p className="appointment-booking-time-label">Available Time Slots:</p>
                <div className="appointment-booking-time-slots">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      className={`appointment-booking-time-btn ${selectedTime === time ? 'appointment-booking-btn-selected' : ''}`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="appointment-booking-actions">
            {step > 1 && (
              <button 
                onClick={() => setStep(step - 1)}
                className="appointment-booking-btn appointment-booking-btn-secondary"
              >
                Back
              </button>
            )}
            <button
              onClick={handleBooking}
              disabled={
                (step === 1 && !selectedDepartment) ||
                (step === 2 && !selectedDoctor) ||
                (step === 3 && (!selectedDate || !selectedTime))
              }
              className="appointment-booking-btn appointment-booking-btn-primary"
            >
              {step === 3 ? 'Confirm Appointment' : 'Next'}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AppointmentBooking;