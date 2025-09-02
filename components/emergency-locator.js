// components/EmergencyLocator.js
import { useState, useEffect } from 'react';

const EmergencyLocator = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [emergencyServices, setEmergencyServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Mock emergency services data
    const services = [
      { id: 1, name: 'City General ER', distance: '2.3 km', waitTime: '15 min', beds: 12, address: '123 Medical Way, Healthcare City', phone: '(555) 123-HELP' },
      { id: 2, name: 'Community Hospital', distance: '4.1 km', waitTime: '25 min', beds: 8, address: '456 Care Ave, Healthtown', phone: '(555) 456-HELP' },
      { id: 3, name: 'University Medical', distance: '5.7 km', waitTime: '10 min', beds: 20, address: '789 University Blvd, Medville', phone: '(555) 789-HELP' },
      { id: 4, name: 'City Hospital', distance: '3.7 km', waitTime: '10 min', beds: 15, address: '309 University Blvd, Lahore', phone: '(555) 789-HELP' }
    ];
    setEmergencyServices(services);
  }, []);

  const getLocation = () => {
    setIsLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setIsLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setIsLoading(false);
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
      setIsLoading(false);
    }
  };

  const handleCallEmergency = (service) => {
    alert(`Calling ${service.name} at ${service.phone}`);
  };

  const handleGetDirections = (service) => {
    alert(`Getting directions to ${service.name} at ${service.address}`);
  };

  return (
    <div className="emergency-locator">
      <h2 className="emergency-locator-title">Emergency Services Near You</h2>
      
      <div className="emergency-locator-header">
        <button 
          onClick={getLocation} 
          className="emergency-locator-btn emergency-locator-btn-primary"
          disabled={isLoading}
        >
          {isLoading ? '🔄 Locating...' : '📍 Use My Location'}
        </button>
        {userLocation && <span className="emergency-locator-location-found">Location found!</span>}
      </div>

      <div className="emergency-locator-list">
        {emergencyServices.map(service => (
          <div key={service.id} className="emergency-locator-card">
            <h3 className="emergency-locator-card-title">{service.name}</h3>
            <div className="emergency-locator-service-info">
              <span className="emergency-locator-info-item">🚑 {service.distance} away</span>
              <span className="emergency-locator-info-item">⏱️ Wait: {service.waitTime}</span>
              <span className="emergency-locator-info-item">🛏️ Beds: {service.beds} available</span>
            </div>
            <div className="emergency-locator-action-buttons">
              <button 
                onClick={() => setSelectedService(service)}
                className="emergency-locator-btn emergency-locator-btn-secondary"
              >
                View Details
              </button>
              <button 
                onClick={() => handleCallEmergency(service)}
                className="emergency-locator-btn emergency-locator-btn-emergency"
              >
                Call Emergency
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedService && (
        <div className="emergency-locator-modal">
          <div className="emergency-locator-modal-content">
            <button 
              onClick={() => setSelectedService(null)}
              className="emergency-locator-modal-close"
            >
              ×
            </button>
            <h3 className="emergency-locator-modal-title">{selectedService.name}</h3>
            <div className="emergency-locator-modal-details">
              <p className="emergency-locator-modal-detail">📍 Address: {selectedService.address}</p>
              <p className="emergency-locator-modal-detail">📞 Phone: {selectedService.phone}</p>
              <p className="emergency-locator-modal-detail">⏱️ Current wait time: {selectedService.waitTime}</p>
              <p className="emergency-locator-modal-detail">🛏️ Beds available: {selectedService.beds}</p>
            </div>
            <button 
              onClick={() => handleGetDirections(selectedService)}
              className="emergency-locator-btn emergency-locator-btn-primary emergency-locator-modal-btn"
            >
              Get Directions
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmergencyLocator;