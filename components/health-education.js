// components/HealthEducation.js
import { useState } from 'react';

const HealthEducation = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const healthArticles = [
    { 
      id: 1, 
      title: 'Understanding Heart Disease', 
      category: 'Cardiology', 
      readTime: '5 min',
      content: 'Heart disease refers to various types of conditions that can affect heart function. The most common type is coronary artery disease, which can cause heart attacks. Lifestyle changes, medications, and procedures can help manage heart disease.',
      image: '❤️'
    },
    { 
      id: 2, 
      title: 'Diabetes Management Tips', 
      category: 'Endocrinology', 
      readTime: '7 min',
      content: 'Managing diabetes requires a balance of healthy eating, physical activity, and sometimes medication. Monitoring blood sugar levels regularly helps you understand how food, activity, and stress affect your diabetes.',
      image: '🩸'
    },
    { 
      id: 3, 
      title: 'Mental Health Awareness', 
      category: 'Psychiatry', 
      readTime: '10 min',
      content: 'Mental health includes our emotional, psychological, and social well-being. It affects how we think, feel, and act. Mental health is important at every stage of life, from childhood through adulthood.',
      image: '🧠'
    },
    { 
      id: 4, 
      title: 'Healthy Eating Guide', 
      category: 'Nutrition', 
      readTime: '8 min',
      content: 'A healthy diet helps to protect against malnutrition and noncommunicable diseases. Eating a variety of foods and consuming less salt, sugars, and saturated fats are essential for healthy eating.',
      image: '🥗'
    },
    { 
      id: 5, 
      title: 'Exercise for Seniors', 
      category: 'Geriatrics', 
      readTime: '6 min',
      content: 'Regular physical activity is one of the most important things older adults can do for their health. It can prevent or delay many health problems associated with aging.',
      image: '🚶'
    },
    { 
      id: 6, 
      title: 'Child Vaccination Schedule', 
      category: 'Pediatrics', 
      readTime: '9 min',
      content: 'Vaccines help protect infants, children, and teens from serious diseases. Following the recommended vaccination schedule provides immunity early in life before children are exposed to potentially life-threatening diseases.',
      image: '💉'
    }
  ];

  const categories = ['all', ...new Set(healthArticles.map(article => article.category))];

  const filteredArticles = healthArticles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="health-education">
      <div className="health-education-container">
        <header className="health-education-header">
          <h2 className="health-education-title">Health Education Library</h2>
          <p className="health-education-subtitle">Explore our collection of health resources and educational materials</p>
        </header>
        
        <div className="library-controls">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search health topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-box">
            <span className="filter-icon">📂</span>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="category-filter"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3 className="no-results-title">No articles found</h3>
            <p className="no-results-text">Try adjusting your search or filter criteria</p>
            <button 
              onClick={() => { setSelectedCategory('all'); setSearchTerm(''); }}
              className="health-edu-btn health-edu-btn-primary"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div className="results-info">
              <p className="results-count">{filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found</p>
            </div>
            
            <div className="articles-grid">
              {filteredArticles.map(article => (
                <div key={article.id} className="article-card" onClick={() => setSelectedArticle(article)}>
                  <div className="article-image">
                    {article.image}
                  </div>
                  <div className="article-content">
                    <h3 className="article-title">{article.title}</h3>
                    <div className="article-meta">
                      <span className="article-category">{article.category}</span>
                      <span className="article-read-time">{article.readTime} read</span>
                    </div>
                    <p className="article-excerpt">{article.content.substring(0, 80)}...</p>
                    <button className="health-edu-btn health-edu-btn-secondary">
                      Read Article
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {selectedArticle && (
          <div className="article-modal">
            <div className="modal-overlay" onClick={() => setSelectedArticle(null)}></div>
            <div className="modal-content">
              <button 
                onClick={() => setSelectedArticle(null)}
                className="modal-close"
              >
                ×
              </button>
              
              <div className="modal-header">
                <div className="modal-image">
                  {selectedArticle.image}
                </div>
                <div className="modal-title-section">
                  <h2 className="modal-title">{selectedArticle.title}</h2>
                  <div className="modal-meta">
                    <span className="modal-category">{selectedArticle.category}</span>
                    <span className="modal-read-time">{selectedArticle.readTime} read</span>
                  </div>
                </div>
              </div>
              
              <div className="modal-body">
                <p>{selectedArticle.content}</p>
                <div className="medical-disclaimer">
                  <h4>Medical Disclaimer</h4>
                  <p>This information is for educational purposes only and is not intended as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician with any questions you may have regarding a medical condition.</p>
                </div>
              </div>
              
              <div className="modal-actions">
                <button className="health-edu-btn health-edu-btn-primary">
                  <span className="btn-icon">🖨️</span>
                  Print
                </button>
                <button className="health-edu-btn health-edu-btn-secondary">
                  <span className="btn-icon">📌</span>
                  Save
                </button>
                <button className="health-edu-btn health-edu-btn-secondary">
                  <span className="btn-icon">📤</span>
                  Share
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthEducation;