import HomeNav from '../navigation/homeNav'
import './about.css'

const About = () => {
  return (
    <div className="about-page">
      <HomeNav />
      
      {/* Main Content */}
      <div className="about-main-content">
        <main className="about-content">
          {/* Professional Header Section */}
          <section className="page-header">
            <div className="header-content">
              <div className="header-text">
                <h1 style={{ 
                  color: 'white',
                  textShadow: '0 3px 6px rgba(0, 0, 0, 0.3)',
                  fontSize: '3rem',
                  fontWeight: '700',
                  margin: '0 0 1rem 0',
                  fontFamily: 'inherit'
                }}>About NTPIP</h1>
                <p style={{ 
                  color: 'white',
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  fontSize: '1.3rem',
                  margin: '0',
                  lineHeight: '1.6',
                  fontFamily: 'inherit'
                }}>
                  Non-Teaching Personnel Induction Program - Empowering DepEd staff through structured learning
                </p>
              </div>
            </div>
          </section>

          {/* Program Background Section */}
          <section className="mission-vision-section">
            <div className="info-cards-grid">
              <div className="info-card mission">
                <div className="card-icon">🎯</div>
                <h2 className="card-title">Program Need</h2>
                <p className="card-text">
                  The Human Resource Development (HRD) of DepEd-Schools Division of Toledo City identified the need for a comprehensive induction program for non-teaching personnel to bridge the gap in their professional development. While structured programs exist for teaching staff and school heads, non-teaching personnel lacked similar support, leading to confusion, disorientation, and decreased productivity.
                </p>
              </div>
              
              <div className="info-card vision">
                <div className="card-icon">👁️</div>
                <h2 className="card-title">Program Design</h2>
                <p className="card-text">
                  The customized e-Self Directed Learning Coursebook is anchored on the Teacher Induction Program of Department of Education, offering newly hired NTP's a customized roadmap for professional growth. It's designed to be flexible, allowing completion at their own pace with occasional support from mentors or online resources.
                </p>
              </div>
            </div>
          </section>

          {/* About Program Section */}
          <section className="about-program-section">
            <h2 className="section-title">About the Program</h2>
            <div className="program-content">
              <p className="program-text">
                The Human Resource Development (HRD) of DepEd-Schools Division of Toledo City believed that a comprehensive induction program for non-teaching personnel is necessary to bridge the gap in their professional development. Currently, there are structured induction programs in place for teaching staff and school heads, which have shown to be effective in enhancing performance and job processes. However, there is a lack of a similar program for non-teaching personnel, which can result in confusion, disorientation, and decreased productivity as they are new in their field of work.
              </p>
              <p className="program-text">
                The customized e-Self Directed Learning Coursebook for Newly Hired Non-Teaching Personnel Structured Induction Programs is anchored on the Teacher Induction Program of Department of Education which is a self-paced learning tool that offers newly hired NTP's a customized roadmap for their professional growth. This said coursebook is designed to be flexible, allowing NTP's to complete lessons, activities, and assessments on their own schedule, with occasional support from mentors or online resources. On the other hand, it develops their professional skills and knowledge independently with minimal supervision through the coursebook at their own pace, accessing support through occasional check-ins, mentorship, or online resources when needed.
              </p>
              <p className="program-text">
                Lastly, the Customized e-SDL coursebook for NTP comprises of four (4) distinct courses: Course 1: DepEd Non-Teaching Personnel, Course 2: DepEd Citizens' Charter 2025, Course 3: Administrative Procedures and Office Protocols, and Course 4: Financial Literacy.
              </p>
            </div>
          </section>

          {/* Program Features */}
          <section className="features-section">
            <h2 className="section-title">Program Features</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">📚</div>
                <h3 className="feature-title">4 Core Courses</h3>
                <p className="feature-description">
                  Comprehensive curriculum covering DepEd Non-Teaching Personnel, Citizens Charter 2025, Administrative Procedures, and Financial Literacy.
                </p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">💻</div>
                <h3 className="feature-title">e-Self Directed Learning</h3>
                <p className="feature-description">
                  Customized coursebook designed for flexible, self-paced learning with minimal supervision and independent skill development.
                </p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">📝</div>
                <h3 className="feature-title">Structured Activities</h3>
                <p className="feature-description">
                  Complete lessons, activities, and assessments on your own schedule with occasional support from mentors or online resources.
                </p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3 className="feature-title">Interactive Quizzes</h3>
                <p className="feature-description">
                  Comprehensive quizzes with multiple attempts, instant feedback, and progress tracking to ensure thorough understanding of course materials.
                </p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🏆</div>
                <h3 className="feature-title">Certificates</h3>
                <p className="feature-description">
                  Earn certificates for each completed course and an overall completion certificate upon finishing all courses, with QR code verification.
                </p>
              </div>
              
            </div>
          </section>

          {/* Course Overview */}
          <section className="courses-overview-section">
            <h2 className="section-title">Course Overview</h2>
            <div className="course-list">
              <div className="course-overview-card">
                <div className="course-number">01</div>
                <div className="course-info">
                  <h3 className="course-title">The DepEd Non-Teaching Personnel</h3>
                  <p className="course-description">
                    Understand the organizational structure, roles, and responsibilities of non-teaching personnel in the Department of Education.
                  </p>
                </div>
              </div>
              
              <div className="course-overview-card">
                <div className="course-number">02</div>
                <div className="course-info">
                  <h3 className="course-title">DepEd Citizens Charter 2025</h3>
                  <p className="course-description">
                    Learn about DepEd services, processes, timelines, and the department's commitment to transparent and efficient public service delivery.
                  </p>
                </div>
              </div>
              
              <div className="course-overview-card">
                <div className="course-number">03</div>
                <div className="course-info">
                  <h3 className="course-title">Administrative Procedures and Office Protocols</h3>
                  <p className="course-description">
                    Master the administrative processes, disciplinary procedures, and office protocols essential for effective workplace operations.
                  </p>
                </div>
              </div>
              
              <div className="course-overview-card">
                <div className="course-number">04</div>
                <div className="course-info">
                  <h3 className="course-title">Financial Literacy</h3>
                  <p className="course-description">
                    Develop essential financial management skills including budgeting, saving, investing, and avoiding financial scams.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="cta-section">
            <div className="cta-content">
              <h2 className="cta-title">Ready to Begin Your Journey?</h2>
              <p className="cta-text">
                Join hundreds of DepEd non-teaching personnel who are enhancing their professional skills through our comprehensive training program.
              </p>
              <div className="cta-buttons">
                <button 
                  className="cta-button primary"
                  onClick={() => window.location.href = '/signup'}
                >
                  <span>📝</span> Register Now
                </button>
                <button 
                  className="cta-button secondary"
                  onClick={() => window.location.href = '/login'}
                >
                  <span>🔑</span> Login
                </button>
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

export default About

