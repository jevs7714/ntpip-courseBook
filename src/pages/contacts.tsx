import HomeNav from '../navigation/homeNav'
import './contacts.css'

const Contacts = () => {

  return (
    <div className="contacts-page">
      <HomeNav />
      
      {/* Main Content */}
      <div className="contacts-main-content">
        <main className="contacts-content">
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
                }}>Contact Us</h1>
                <p style={{ 
                  color: 'white',
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  fontSize: '1.2rem',
                  margin: '0',
                  lineHeight: '1.6',
                  fontFamily: 'inherit'
                }}>
                  Get in touch with the Non-Teaching Personnel Induction Program team
                </p>
              </div>
            </div>
          </section>

          {/* Contact Information Cards */}
          <section className="contact-cards-section">
            <div className="contact-cards-grid">
              {/* Main Office Card */}
              <div className="contact-card">
                <div className="contact-card-icon">🏢</div>
                <h3 className="contact-card-title">Main Office</h3>
                <div className="contact-info">
                  <p><strong>Department of Education</strong></p>
                  <p>Schools Division of Toledo City</p>
                  <p>Region VII - Central Visayas</p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="contact-card">
                <div className="contact-card-icon">📞</div>
                <h3 className="contact-card-title">Phone</h3>
                <div className="contact-info">
                  <p><strong>Main Telephone:</strong></p>
                  <p>(032) 467-5104</p>
                  <p><strong>Other Numbers:</strong></p>
                  <p>(032) 467-8284</p>
                  <p>(032) 322-6038</p>
                  <p>(032) 467-8448</p>
                </div>
              </div>

              {/* Email Card */}
              <div className="contact-card">
                <div className="contact-card-icon">📧</div>
                <h3 className="contact-card-title">Email</h3>
                <div className="contact-info">
                  <p><strong>Official Email:</strong></p>
                  <p>toledo.city@deped.gov.ph</p>
                  <p><strong>Website:</strong></p>
                  <p>depedtoledocity.net</p>
                </div>
              </div>

              {/* Location Card */}
              <div className="contact-card">
                <div className="contact-card-icon">📍</div>
                <h3 className="contact-card-title">Location</h3>
                <div className="contact-info">
                  <p><strong>Address:</strong></p>
                  <p>D. Macapagal Highway</p>
                  <p>Poblacion, Toledo City, Cebu</p>
                  <p>Philippines 6038</p>
                </div>
              </div>

              {/* Office Hours Card */}
              <div className="contact-card">
                <div className="contact-card-icon">🕐</div>
                <h3 className="contact-card-title">Office Hours</h3>
                <div className="contact-info">
                  <p><strong>Monday - Friday:</strong></p>
                  <p>8:00 AM - 5:00 PM</p>
                  <p><strong>Saturday - Sunday:</strong></p>
                  <p>Closed</p>
                </div>
              </div>

              {/* Website Card */}
              <div className="contact-card">
                <div className="contact-card-icon">🌐</div>
                <h3 className="contact-card-title">Website & Social Media</h3>
                <div className="contact-info">
                  <p><strong>Official Website:</strong></p>
                  <a 
                    href="https://depedtoledocity.net" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    depedtoledocity.net
                  </a>
                  <p style={{ marginTop: '10px' }}><strong>Facebook:</strong></p>
                  <a 
                    href="https://www.facebook.com/DepEdTayoToledoCity" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    DepEd Tayo Toledo City
                  </a>
                </div>
              </div>
            </div>
          </section>

        </main>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-left">
            <p>© 2025 Department of Education</p>
          </div>
          <div className="footer-center">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
          </div>
          <div className="footer-right">
            <p>Follow us on social media</p>
            <a href="https://depedtoledocity.net" target="_blank" rel="noopener noreferrer" className="footer-link">
              https://depedtoledocity.net
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Contacts

