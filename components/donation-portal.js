// components/DonationPortal.js
import { useState } from 'react';

const DonationPortal = () => {
  const [donationType, setDonationType] = useState('money');
  const [amount, setAmount] = useState('');
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [donationStatus, setDonationStatus] = useState(null);
  const [bloodType, setBloodType] = useState('');
  const [supplyItem, setSupplyItem] = useState('');
  const [quantity, setQuantity] = useState('');

  const donationOptions = {
    money: [25, 50, 100, 250, 500],
    blood: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    supplies: ['Masks', 'Gloves', 'Sanitizer', 'Medical Equipment']
  };

  const handleDonation = (e) => {
    e.preventDefault();
    setDonationStatus('processing');
    
    // Simulate donation processing
    setTimeout(() => {
      setDonationStatus('success');
    }, 2000);
  };

  if (donationStatus === 'success') {
    return (
      <div className="donation-portal">
        <div className="donation-container">
          <header className="donation-header">
            <h2 className="donation-title">Support Our Hospital</h2>
            <p className="donation-subtitle">Your Generosity Makes a Difference</p>
          </header>
          
          <div className="donation-complete">
            <div className="complete-icon">🎉</div>
            <h3 className="complete-title">Thank You for Your Generosity!</h3>
            <div className="donation-result">
              <h4>Donation Confirmed</h4>
              <p>
                Your {donationType} donation has been successfully received.
                A confirmation email has been sent to {donorInfo.email}.
              </p>
            </div>
            <div className="donation-actions">
              <button 
                onClick={() => { 
                  setDonationStatus(null); 
                  setAmount(''); 
                  setBloodType('');
                  setSupplyItem('');
                  setQuantity('');
                  setDonorInfo({ name: '', email: '', phone: '' }); 
                }} 
                className="donation-btn donation-btn-secondary"
              >
                Make Another Donation
              </button>
              <button className="donation-btn donation-btn-primary">
                View Tax Receipt
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="donation-portal">
      <div className="donation-container">
        <header className="donation-header">
          <h2 className="donation-title">Support Our Hospital</h2>
          <p className="donation-subtitle">Your Generosity Makes a Difference</p>
        </header>
        
        <div className="donation-types">
          <div className="type-selector">
            <button 
              className={`type-btn ${donationType === 'money' ? 'active' : ''}`} 
              onClick={() => setDonationType('money')}
            >
              💰 Monetary
            </button>
            <button 
              className={`type-btn ${donationType === 'blood' ? 'active' : ''}`} 
              onClick={() => setDonationType('blood')}
            >
              🩸 Blood
            </button>
            <button 
              className={`type-btn ${donationType === 'supplies' ? 'active' : ''}`} 
              onClick={() => setDonationType('supplies')}
            >
              🎁 Supplies
            </button>
          </div>
        </div>

        <form onSubmit={handleDonation} className="donation-form">
          {donationType === 'money' && (
            <div className="donation-section">
              <h3 className="section-title">Select Amount</h3>
              <div className="amount-options">
                {donationOptions.money.map(amt => (
                  <button
                    key={amt}
                    type="button"
                    className={`amount-btn ${amount === amt ? 'selected' : ''}`}
                    onClick={() => setAmount(amt)}
                  >
                    ${amt}
                  </button>
                ))}
              </div>
              <input
                type="number"
                placeholder="Or enter custom amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="donation-input"
              />
            </div>
          )}

          {donationType === 'blood' && (
            <div className="donation-section">
              <h3 className="section-title">Blood Donation</h3>
              <select
                value={bloodType}
                onChange={(e) => setBloodType(e.target.value)}
                className="donation-select"
                required
              >
                <option value="">Select Blood Type</option>
                {donationOptions.blood.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <div className="info-note">
                <p>Next blood drive: March 25, 2024 at Hospital Main Campus</p>
              </div>
            </div>
          )}

          {donationType === 'supplies' && (
            <div className="donation-section">
              <h3 className="section-title">Needed Supplies</h3>
              <select
                value={supplyItem}
                onChange={(e) => setSupplyItem(e.target.value)}
                className="donation-select"
                required
              >
                <option value="">Select Item to Donate</option>
                {donationOptions.supplies.map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
              <input 
                type="number" 
                placeholder="Quantity" 
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="donation-input"
                required
              />
            </div>
          )}

          <div className="donation-section">
            <h3 className="section-title">Your Information</h3>
            <input
              type="text"
              placeholder="Full Name"
              value={donorInfo.name}
              onChange={(e) => setDonorInfo({ ...donorInfo, name: e.target.value })}
              className="donation-input"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              value={donorInfo.email}
              onChange={(e) => setDonorInfo({ ...donorInfo, email: e.target.value })}
              className="donation-input"
              required
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={donorInfo.phone}
              onChange={(e) => setDonorInfo({ ...donorInfo, phone: e.target.value })}
              className="donation-input"
            />
          </div>

          <div className="donation-actions">
            <button 
              type="submit" 
              className="donation-btn donation-btn-primary"
              disabled={donationStatus === 'processing'}
            >
              {donationStatus === 'processing' ? 'Processing...' : 'Complete Donation'}
            </button>
          </div>
        </form>

        <div className="impact-section">
          <h3 className="section-title">Your Impact</h3>
          <div className="impact-grid">
            <div className="impact-card">
              <div className="impact-icon">💰</div>
              <div className="impact-content">
                <h4>$50 Provides</h4>
                <p>Medical supplies for 10 patients</p>
              </div>
            </div>
            <div className="impact-card">
              <div className="impact-icon">🩸</div>
              <div className="impact-content">
                <h4>1 Blood Donation</h4>
                <p>Can save up to 3 lives</p>
              </div>
            </div>
            <div className="impact-card">
              <div className="impact-icon">🎁</div>
              <div className="impact-content">
                <h4>Supply Donations</h4>
                <p>Help protect our healthcare workers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationPortal;