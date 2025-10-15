import './App.css'
import { Routes, Route } from 'react-router-dom'
import depedSeal from './assets/Deped-Seal-1080x608 2.png'
import headsInDepEd from './assets/building.jpeg'
import bagongPilipinasLogo from './assets/Bagong-Pilipinas-Logo 3.png'
import sdoToledoLogo from './assets/SDO-TOLEDO-LOGO 3.png'
import Login from './pages/login'
import Signup from './pages/signup'
import Dashboard from './pages/dashboard'
import Courses from './pages/courses'
import CourseDetails from './pages/courseDetails'
import DefAcro from './pages/defAcro'
import Calendar from './pages/calendar'
import VerifyCert from './pages/verifyCert'
import CompleteCert from './pages/completeCert'
import Contacts from './pages/contacts'
import About from './pages/about'
import HomeNav from './navigation/homeNav'

function App() {
  const videos = [
    {
      id: 'IuZFWn6TCdc',
      title: 'Educational Video 1',
      embedUrl: 'https://www.youtube.com/embed/IuZFWn6TCdc'
    },
    {
      id: 'piJ-jbnP3Uk',
      title: 'Educational Video 2',
      embedUrl: 'https://www.youtube.com/embed/piJ-jbnP3Uk'
    }
  ]

  return (
    <div className="app">
      {/* Routes */}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify" element={<VerifyCert />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course/:courseId" element={<CourseDetails />} />
        <Route path="/acronyms" element={<DefAcro />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/complete-certificate" element={<CompleteCert />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/about" element={<About />} />
        <Route path="/" element={
          <>
            {/* Header Navigation - Only on Home Page */}
            <HomeNav />

            {/* Main Blue Banner */}
            <section className="blue-banner">
              <div className="banner-content">
                <div className="left-block">
                  <div className="deped-seal">
                    <img src={depedSeal} alt="Department of Education Seal" className="deped-seal-img" />
                  </div>
                  <div className="official-info">
                    <p className="info-line underlined">REPUBLIC OF THE PHILIPPINES</p>
                    <p className="info-line department">DEPARTMENT OF EDUCATION</p>
                    <p className="info-line">REGION VII</p>
                    <p className="info-line">SCHOOLS DIVISIONS OF TOLEDO CITY</p>
                  </div>
                </div>
                <div className="official-logos">
                  <div className="city-logo">
                    <img src={sdoToledoLogo} alt="SDO Toledo City Department of Education" className="official-logo-img" />
                  </div>
                  <div className="bagong-pilipinas-logo">
                    <img src={bagongPilipinasLogo} alt="Bagong Pilipinas" className="official-logo-img" />
                  </div>
                </div>
              </div>
            </section>

            {/* Group Photo Section */}
            <section className="photo-section">
              <div className="photo-container">
                <div className="photo-content">
                  <img src={headsInDepEd} alt="Heads in DepEd - Professional Training Environment" className="group-photo" />
                  <div className="photo-overlay">
                    <h3 className="photo-title">Professional Training Environment</h3>
                    <p className="photo-caption">Department of Education Personnel in Training Session</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Main Title Section */}
            <section className="title-section">
              <div className="title-content">
                <div className="title-border-top"></div>
                <h2 className="main-title">
                  Customized e-Self Directed Learning (eSDL)
                </h2>
                <h3 className="subtitle">
                  Coursebook for Structured Induction Programs of
                </h3>
                <h4 className="program-title">
                  Newly Hired Non-Teaching Personnel (NTP)
                </h4>
                <div className="title-border-bottom"></div>
              </div>
            </section>

            {/* Featured Videos Section */}
            <section className="featured-video-section">
              <div className="video-header">
                <div className="video-header-content">
                  <div className="video-icon">🎥</div>
                  <h3 className="video-header-title">Watch Videos</h3>
                </div>
                <div className="video-header-subtitle">Educational resources to enhance your learning journey</div>
              </div>
              
              <div className="videos-grid">
                {videos.map((video) => (
                  <div key={video.id} className="video-container">
                    <div className="video-wrapper">
                      <iframe
                        src={video.embedUrl}
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="video-iframe"
                      ></iframe>
                    </div>
                    <div className="video-info">
                      <h4 className="video-title">{video.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </section>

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
                  <a href="https://depedtoledocity.net" className="footer-link">https://depedtoledocity.net</a>
                </div>
              </div>
            </footer>
          </>
        } />
      </Routes>
    </div>
  )
}

export default App
