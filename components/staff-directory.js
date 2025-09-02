// components/StaffDirectory.js
import { useState } from 'react';

const StaffDirectory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const medicalStaff = [
    { 
      id: 1, 
      name: 'Dr. Sarah Chen', 
      department: 'Cardiology', 
      specialty: 'Heart Disease & Cardiovascular Health', 
      education: 'MD, Harvard Medical School',
      experience: '15 years',
      available: true,
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80'
    },
    { 
      id: 2, 
      name: 'Dr. Michael Rodriguez', 
      department: 'Pediatrics', 
      specialty: 'Child Health & Development', 
      education: 'MD, Johns Hopkins University',
      experience: '12 years',
      available: false,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80'
    },
    { 
      id: 3, 
      name: 'Dr. Emily Watson', 
      department: 'Orthopedics', 
      specialty: 'Sports Medicine & Joint Replacement', 
      education: 'MD, Stanford University',
      experience: '10 years',
      available: true,
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80'
    },
    { 
      id: 4, 
      name: 'Dr. James Kim', 
      department: 'Neurology', 
      specialty: 'Brain Disorders & Neuropathology', 
      education: 'MD, Mayo Clinic Alix School of Medicine',
      experience: '18 years',
      available: true,
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80'
    },
    { 
      id: 5, 
      name: 'Dr. Lisa Thompson', 
      department: 'Dermatology', 
      specialty: 'Skin Care & Cosmetic Dermatology', 
      education: 'MD, University of California, San Francisco',
      experience: '9 years',
      available: false,
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80'
    },
    { 
      id: 6, 
      name: 'Dr. Robert Johnson', 
      department: 'Oncology', 
      specialty: 'Cancer Treatment & Research', 
      education: 'MD, MD Anderson Cancer Center',
      experience: '20 years',
      available: true,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80'
    }
  ];

  const departments = ['all', ...new Set(medicalStaff.map(staff => staff.department))];

  const filteredStaff = medicalStaff.filter(staff => {
    const matchesSearch = staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         staff.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         staff.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || staff.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="staff-directory">
      <div className="staff-directory-container">
        <header className="staff-directory-header">
          <h2 className="staff-directory-title">Medical Staff Directory</h2>
          <p className="staff-directory-subtitle">Find and connect with our healthcare professionals</p>
        </header>
        
        <div className="directory-controls">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name, specialty, or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-box">
            <span className="filter-icon">📂</span>
            <select 
              value={selectedDepartment} 
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="department-filter"
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>
                  {dept === 'all' ? 'All Departments' : dept}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredStaff.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">👨‍⚕️</div>
            <h3 className="no-results-title">No staff members found</h3>
            <p className="no-results-text">Try adjusting your search or filter criteria</p>
            <button 
              onClick={() => { setSelectedDepartment('all'); setSearchTerm(''); }}
              className="staff-btn staff-btn-primary"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div className="results-info">
              <p className="results-count">{filteredStaff.length} staff member{filteredStaff.length !== 1 ? 's' : ''} found</p>
            </div>
            
            <div className="staff-grid">
              {filteredStaff.map(doctor => (
                <div key={doctor.id} className="doctor-card">
                  <div className="doctor-image">
                    <img src={doctor.image} alt={doctor.name} />
                    <span className={`availability ${doctor.available ? 'available' : 'unavailable'}`}>
                      {doctor.available ? 'Available Today' : 'Not Available'}
                    </span>
                  </div>
                  
                  <div className="doctor-info">
                    <h3 className="doctor-name">{doctor.name}</h3>
                    <p className="doctor-department">{doctor.department}</p>
                    <p className="doctor-specialty">{doctor.specialty}</p>
                    <div className="doctor-meta">
                      <span className="doctor-experience">{doctor.experience} experience</span>
                    </div>
                  </div>

                  <div className="doctor-actions">
                    <button 
                      onClick={() => setSelectedDoctor(doctor)}
                      className="staff-btn staff-btn-secondary"
                    >
                      View Profile
                    </button>
                    <button 
                      disabled={!doctor.available}
                      className={`staff-btn ${doctor.available ? 'staff-btn-primary' : 'staff-btn-disabled'}`}
                    >
                      Book Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {selectedDoctor && (
          <div className="doctor-modal">
            <div className="modal-overlay" onClick={() => setSelectedDoctor(null)}></div>
            <div className="modal-content">
              <button 
                onClick={() => setSelectedDoctor(null)}
                className="modal-close"
              >
                ×
              </button>
              
              <div className="modal-header">
                <div className="modal-image">
                  <img src={selectedDoctor.image} alt={selectedDoctor.name} />
                  <span className={`modal-availability ${selectedDoctor.available ? 'available' : 'unavailable'}`}>
                    {selectedDoctor.available ? 'Available Today' : 'Not Available'}
                  </span>
                </div>
                <div className="modal-title-section">
                  <h2 className="modal-name">{selectedDoctor.name}</h2>
                  <p className="modal-department">{selectedDoctor.department}</p>
                  <p className="modal-specialty">{selectedDoctor.specialty}</p>
                </div>
              </div>
              
              <div className="modal-body">
                <div className="doctor-details">
                  <div className="detail-item">
                    <span className="detail-label">Education</span>
                    <span className="detail-value">{selectedDoctor.education}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Experience</span>
                    <span className="detail-value">{selectedDoctor.experience}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Specialty</span>
                    <span className="detail-value">{selectedDoctor.specialty}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Status</span>
                    <span className={`detail-value status ${selectedDoctor.available ? 'available' : 'unavailable'}`}>
                      {selectedDoctor.available ? 'Available for appointments' : 'Not available for new appointments'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="modal-actions">
                <button 
                  disabled={!selectedDoctor.available}
                  className={`staff-btn ${selectedDoctor.available ? 'staff-btn-primary' : 'staff-btn-disabled'}`}
                >
                  <span className="btn-icon">📅</span>
                  Book Appointment
                </button>
                <button className="staff-btn staff-btn-secondary">
                  <span className="btn-icon">✉️</span>
                  Send Message
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffDirectory;