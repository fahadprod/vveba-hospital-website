// components/MedicalRecordsManager.js
import { useState } from 'react';

const MedicalRecordsManager = () => {
  const [documents, setDocuments] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    setUploading(true);
    
    // Simulate upload process
    setTimeout(() => {
      const newDocs = files.map(file => ({
        id: Date.now() + Math.random(),
        name: file.name,
        type: file.type,
        size: file.size,
        uploadDate: new Date().toLocaleDateString(),
        category: 'Medical Records'
      }));
      
      setDocuments([...documents, ...newDocs]);
      setUploading(false);
    }, 2000);
  };

  const deleteDocument = (id) => {
    setDocuments(documents.filter(doc => doc.id !== id));
  };

  return (
    <div className="medical-records-manager">
      <div className="medical-records-container">
        <header className="medical-records-header">
          <h2 className="medical-records-title">Medical Records Management</h2>
          <p className="medical-records-subtitle">Upload and manage your medical documents securely</p>
        </header>
        
        <div className="upload-section">
          <h3 className="upload-title">Upload Documents</h3>
          <div className="upload-area">
            <input
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileUpload}
              id="file-upload"
              className="file-input"
            />
            <label htmlFor="file-upload" className={`upload-btn ${uploading ? 'uploading' : ''}`}>
              <span className="upload-icon">📁</span>
              {uploading ? 'Uploading...' : 'Select Files to Upload'}
            </label>
            <p className="upload-note">Supported formats: PDF, JPG, PNG (Max 10MB each)</p>
          </div>
        </div>

        <div className="documents-section">
          <h3 className="documents-title">Your Documents ({documents.length})</h3>
          
          {documents.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📄</div>
              <p className="empty-text">No documents uploaded yet</p>
              <p className="empty-subtext">Upload your medical records to get started</p>
            </div>
          ) : (
            <div className="documents-grid">
              {documents.map(doc => (
                <div key={doc.id} className="document-card">
                  <div className="document-icon">
                    {doc.type.includes('pdf') ? '📕' : '🖼️'}
                  </div>
                  <div className="document-info">
                    <h4 className="document-name">{doc.name}</h4>
                    <p className="document-meta">
                      <span className="document-category">{doc.category}</span>
                      <span className="document-date">{doc.uploadDate}</span>
                      <span className="document-size">{Math.round(doc.size / 1024)}KB</span>
                    </p>
                  </div>
                  <div className="document-actions">
                    <button className="doc-btn view-btn">
                      <span className="btn-icon">👁️</span>
                      View
                    </button>
                    <button className="doc-btn download-btn">
                      <span className="btn-icon">📥</span>
                      Download
                    </button>
                    <button 
                      onClick={() => deleteDocument(doc.id)} 
                      className="doc-btn delete-btn"
                    >
                      <span className="btn-icon">🗑️</span>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="security-notice">
          <div className="security-icon">🔒</div>
          <div className="security-content">
            <h4 className="security-title">Security Notice</h4>
            <p className="security-text">All documents are encrypted and stored securely in compliance with HIPAA regulations.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalRecordsManager;