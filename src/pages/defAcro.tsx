// import React from 'react'
import DashNav from '../navigation/dashNav'
import './defAcro.css'

const DefAcro = () => {
  return (
    <div className="defacro-page">
      <DashNav activePage="acronyms" />
      
      {/* Main Content */}
      <div className="defacro-main-content">
        <main className="defacro-content">
          {/* Professional Header Section */}
          <section className="page-header">
            <div className="header-content">
              <div className="header-text">
                <h1 style={{ 
                  color: 'white',
                  textShadow: '0 3px 6px rgba(0, 0, 0, 0.3)',
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  margin: '0 0 0.5rem 0',
                  fontFamily: 'inherit'
                }}>Definition of Acronyms</h1>
                <p style={{ 
                  color: 'white',
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  fontSize: '1.2rem',
                  margin: '0',
                  lineHeight: '1.6',
                  fontFamily: 'inherit'
                }}>
                  Comprehensive guide to educational terms, abbreviations, and acronyms used in the Department of Education
                </p>
              </div>
            </div>
          </section>

          {/* PDF Viewer Section */}
          <section className="pdf-viewer-section">
            <div className="pdf-header">
              <h2 className="section-title">Definition of Acronyms Reference Guide</h2>
              <p className="pdf-description">
                This comprehensive guide contains all the essential acronyms, abbreviations, and definitions 
                used throughout the Department of Education and professional development programs.
              </p>
              
              {/* PDF Action Buttons */}
              <div className="pdf-actions">
                <button 
                  className="pdf-action-btn download-btn"
                  onClick={() => {
                    const link = document.createElement('a')
                    link.href = '/src/assets/Definition of Acronyms.pdf'
                    link.download = 'Definition of Acronyms.pdf'
                    link.click()
                  }}
                >
                  <span className="btn-icon">📥</span>
                  Download PDF
                </button>
                <button 
                  className="pdf-action-btn open-btn"
                  onClick={() => {
                    window.open('/src/assets/Definition of Acronyms.pdf', '_blank')
                  }}
                >
                  <span className="btn-icon">🔗</span>
                  Open in New Tab
                </button>
              </div>
            </div>
            
            <div className="pdf-container">
              <iframe
                src="/src/assets/Definition of Acronyms.pdf#toolbar=1&navpanes=1&scrollbar=1"
                className="pdf-iframe"
                title="Definition of Acronyms"
                width="100%"
                height="800"
              />
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default DefAcro
