import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import DashNav from '../navigation/dashNav'
import { authApiService } from '../services/authApi'
import { courseProgressApiService } from '../services/courseProgressApi'
import { quizResultApiService } from '../services/quizResultApi'
import depedSeal from '../assets/Deped-Seal-1080x608 2.png'
import sdoToledoLogo from '../assets/SDO-TOLEDO-LOGO 3.png'
import './completeCert.css'

const CompleteCert = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [allCoursesCompleted, setAllCoursesCompleted] = useState(false)
  const [quizScores, setQuizScores] = useState<{[key: number]: number}>({})

  useEffect(() => {
    verifyCompletion()
  }, [])

  const verifyCompletion = async () => {
    try {
      const user = authApiService.getCurrentUser()
      if (!user) {
        navigate('/login')
        return
      }

      // Fetch all course progress
      const progressResponse = await courseProgressApiService.getAllCourseProgressByUser(user.uid)
      
      if (progressResponse.success && progressResponse.data) {
        // Check if all 4 courses (1, 2, 3, 4) are completed
        const courses = [1, 2, 3, 4]
        const completedCourses = progressResponse.data.filter(cp => 
          courses.includes(cp.course_id) && cp.status === 'completed'
        )
        
        console.log('📊 Completed courses:', completedCourses.length, 'out of', courses.length)
        
        if (completedCourses.length === 4) {
          setAllCoursesCompleted(true)
          
          // Fetch quiz scores for each course
          const scores: {[key: number]: number} = {}
          for (const courseId of courses) {
            const quizResponse = await quizResultApiService.getQuizResultsByUserAndCourse(user.uid, courseId)
            if (quizResponse.success && quizResponse.data) {
              const passedQuiz = quizResponse.data.find(qr => qr.passed)
              if (passedQuiz) {
                scores[courseId] = passedQuiz.score
              }
            }
          }
          setQuizScores(scores)
        } else {
          // Not all courses completed - redirect to courses page
          alert('⚠️ You must complete all 4 courses to claim the overall certificate.')
          navigate('/courses')
        }
      }
    } catch (error) {
      console.error('Failed to verify completion:', error)
      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  const handlePrintCertificate = () => {
    const cert = document.getElementById('completion-certificate-area')
    if (!cert) return
    const iframe = document.createElement('iframe')
    iframe.style.position = 'fixed'
    iframe.style.right = '0'
    iframe.style.bottom = '0'
    iframe.style.width = '0'
    iframe.style.height = '0'
    iframe.style.border = '0'
    document.body.appendChild(iframe)

    const styles = `
      @page { 
        size: A4 portrait; 
        margin: 8mm; 
      }
      html, body { 
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
        -webkit-print-color-adjust: exact; 
        print-color-adjust: exact;
        margin: 0;
        padding: 0;
        width: 210mm;
        height: 297mm;
      }
      #completion-certificate-area {
        width: 100% !important;
        max-width: 190mm !important;
        margin: 0 auto !important;
      }
      #completion-certificate-area > div {
        box-shadow: none !important;
        background: #fff !important;
        border: 2px solid #1e3c72 !important;
        padding: 15mm 12mm !important;
        width: 100% !important;
        max-width: 190mm !important;
        min-height: auto !important;
        margin: 0 auto !important;
        page-break-inside: avoid !important;
        border-radius: 0 !important;
      }
      * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
    `

    const doc = iframe.contentWindow?.document
    if (!doc) return
    doc.open()
    doc.write(`<!doctype html><html><head><meta charset="utf-8" /><title>Certificate</title><style>${styles}</style></head><body>${cert.outerHTML}</body></html>`)
    doc.close()

    const onLoad = () => {
      try { iframe.contentWindow?.focus(); iframe.contentWindow?.print() } finally {
        setTimeout(() => { document.body.removeChild(iframe) }, 300)
      }
    }

    if (iframe.contentWindow?.document.readyState === 'complete') {
      onLoad()
    } else {
      iframe.onload = onLoad
    }
  }

  const handleBackToCourses = () => {
    navigate('/courses')
  }

  if (loading) {
    return (
      <div className="complete-cert-page">
        <DashNav />
        <div className="complete-cert-main-content">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 'calc(100vh - 171px)',
            gap: '2rem'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              border: '6px solid #e9ecef',
              borderTop: '6px solid #1e3c72',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            <div style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#1e3c72'
            }}>
              Verifying completion...
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!allCoursesCompleted) {
    return null
  }

  const user = authApiService.getCurrentUser()
  const averageScore = Object.values(quizScores).reduce((sum, score) => sum + score, 0) / Object.values(quizScores).length

  return (
    <div className="complete-cert-page">
      <DashNav />
      
      <div className="complete-cert-main-content">
        <main className="complete-cert-content">
          {/* Congratulations Header */}
          <section className="congratulations-header">
            <div className="congrats-animation">
              <span className="confetti">🎉</span>
              <span className="confetti">🎊</span>
              <span className="confetti">✨</span>
              <span className="confetti">🏆</span>
              <span className="confetti">🎉</span>
            </div>
            <h1 className="congrats-title">🎓 Congratulations! 🎓</h1>
            <p className="congrats-subtitle">
              You have successfully completed all 4 courses in the Non-Teaching Personnel Induction Program!
            </p>
          </section>

          {/* Certificate Section */}
          <section className="certificate-section">
            <div className="certificate-card" id="completion-certificate-area">
              <div style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                padding: '20px 20px',
                fontFamily: "'Times New Roman', serif",
                color: '#1a1a1a',
                width: '100%',
                maxWidth: '190mm',
                minHeight: 'auto',
                margin: '0 auto',
                position: 'relative',
                border: '2px solid #1e3c72',
                borderRadius: '8px',
                boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)'
              }}>
                {/* Decorative Corners */}
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  width: '30px',
                  height: '30px',
                  background: 'linear-gradient(45deg, #1e3c72, #2a5298)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem',
                  color: 'white',
                  boxShadow: '0 2px 8px rgba(30, 60, 114, 0.3)'
                }}>🏛️</div>
                
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  width: '30px',
                  height: '30px',
                  background: 'linear-gradient(45deg, #DC143C, #FF6B6B)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem',
                  color: 'white',
                  boxShadow: '0 2px 8px rgba(220, 20, 60, 0.3)'
                }}>🎓</div>
                
                <div style={{
                  position: 'absolute',
                  bottom: '10px',
                  left: '10px',
                  width: '30px',
                  height: '30px',
                  background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem',
                  color: 'white',
                  boxShadow: '0 2px 8px rgba(255, 215, 0, 0.4)'
                }}>⭐</div>
                
                <div style={{
                  position: 'absolute',
                  bottom: '10px',
                  right: '10px',
                  width: '30px',
                  height: '30px',
                  background: 'linear-gradient(45deg, #8B4513, #A0522D)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem',
                  color: 'white',
                  boxShadow: '0 2px 8px rgba(139, 69, 19, 0.3)'
                }}>📜</div>

                {/* Top Border */}
                <div style={{
                  position: 'absolute',
                  top: '0',
                  left: '0',
                  right: '0',
                  height: '4px',
                  background: 'linear-gradient(90deg, #1e3c72 0%, #DC143C 25%, #FFD700 50%, #DC143C 75%, #1e3c72 100%)',
                  borderTopLeftRadius: '12px',
                  borderTopRightRadius: '12px'
                }}></div>

                {/* Header with Seals */}
                <div style={{
                  position: 'relative',
                  textAlign: 'center',
                  marginBottom: '20px',
                  paddingTop: '10px',
                  zIndex: 10
                }}>
                  {/* Left Seal */}
                  <div style={{
                    position: 'absolute',
                    top: '0',
                    left: '0',
                    width: '80px',
                    height: '80px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))'
                  }}>
                    <img 
                      src={depedSeal} 
                      alt="Department of Education Seal" 
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain'
                      }}
                    />
                  </div>
                  
                  {/* Right Seal */}
                  <div style={{
                    position: 'absolute',
                    top: '0',
                    right: '0',
                    width: '80px',
                    height: '80px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))'
                  }}>
                    <img 
                      src={sdoToledoLogo} 
                      alt="SDO Toledo Logo" 
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain'
                      }}
                    />
                  </div>
                  
                  {/* Central Header */}
                  <div style={{ 
                    margin: '0 100px',
                    textAlign: 'center',
                    padding: '12px 15px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    borderRadius: '8px',
                    border: '1px solid rgba(30, 60, 114, 0.2)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                  }}>
                    <div style={{
                      fontSize: '14px',
                      margin: '2px 0',
                      fontWeight: '500',
                      color: '#4a5568',
                      letterSpacing: '0.3px'
                    }}>Republic of the Philippines</div>
                    <div style={{
                      fontSize: '16px',
                      fontWeight: 'bold',
                      margin: '4px 0',
                      color: '#1e3c72',
                      textShadow: '0 1px 2px rgba(0,0,0,0.1)'
                    }}>Department of Education</div>
                    <div style={{
                      fontSize: '14px',
                      margin: '2px 0',
                      fontWeight: '600',
                      color: '#2d3748',
                      letterSpacing: '0.5px'
                    }}>REGION VII</div>
                    <div style={{
                      fontSize: '14px',
                      margin: '2px 0',
                      fontWeight: '600',
                      color: '#2d3748',
                      letterSpacing: '0.3px'
                    }}>SCHOOLS DIVISION OF TOLEDO CITY</div>
                  </div>
                </div>
                
                {/* Certificate Body */}
                <div style={{
                  textAlign: 'center',
                  margin: '15px 0',
                  lineHeight: '1.4',
                  zIndex: 10,
                  position: 'relative'
                }}>
                  <div style={{
                    fontSize: '32px',
                    fontWeight: 'bold',
                    margin: '10px 0',
                    background: 'linear-gradient(135deg, #1e3c72, #DC143C, #FFD700)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    textShadow: 'none',
                    letterSpacing: '2px'
                  }}>CERTIFICATE OF COMPLETION</div>
                  
                  <div style={{
                    fontSize: '16px',
                    margin: '12px 0',
                    padding: '10px 25px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    borderRadius: '8px',
                    border: '1px solid rgba(30, 60, 114, 0.2)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                  }}>
                    <span style={{ fontWeight: '600', color: '#2d3748' }}>This is to certify that</span>
                  </div>
                  
                  <div style={{
                    fontSize: '28px',
                    fontWeight: 'bold',
                    margin: '15px 0',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    padding: '15px 25px',
                    background: 'linear-gradient(135deg, rgba(30, 60, 114, 0.15), rgba(220, 20, 60, 0.15))',
                    borderRadius: '10px',
                    border: '2px solid #1e3c72',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                    color: '#1e3c72',
                    textShadow: '1px 1px 2px rgba(0, 0, 0, 0.1)'
                  }}>
                    {user?.fullname || 'JUAN DELA CRUZ'}
                  </div>
                  
                  <div style={{
                    fontSize: '16px',
                    margin: '12px 0',
                    padding: '8px 20px',
                    background: 'rgba(255, 255, 255, 0.8)',
                    borderRadius: '8px',
                    color: '#4a5568',
                    fontWeight: '500'
                  }}>
                    has successfully completed all courses in the
                  </div>
                  
                  <div style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    margin: '12px 0',
                    textTransform: 'uppercase',
                    padding: '12px 20px',
                    background: 'linear-gradient(135deg, #1e3c72, #2a5298)',
                    color: 'white',
                    borderRadius: '10px',
                    boxShadow: '0 4px 15px rgba(30, 60, 114, 0.3)',
                    letterSpacing: '1px',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
                  }}>
                    NON-TEACHING PERSONNEL INDUCTION PROGRAM
                  </div>
                  
                  {/* Course Scores */}
                  <div style={{
                    margin: '15px 0',
                    padding: '12px 15px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    borderRadius: '8px',
                    border: '1px solid rgba(30, 60, 114, 0.2)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                  }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px', color: '#1e3c72' }}>
                      Course Completion Summary
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '8px', fontSize: '13px' }}>
                      <div style={{ textAlign: 'left', fontWeight: '500' }}>Course 1 - The DepEd Non-Teaching Personnel</div>
                      <div style={{ textAlign: 'right', fontWeight: 'bold', color: '#28a745' }}>{quizScores[1] || 0}%</div>
                      
                      <div style={{ textAlign: 'left', fontWeight: '500' }}>Course 2 - DepEd Citizens Charter 2025</div>
                      <div style={{ textAlign: 'right', fontWeight: 'bold', color: '#28a745' }}>{quizScores[2] || 0}%</div>
                      
                      <div style={{ textAlign: 'left', fontWeight: '500' }}>Course 3 - Administrative Procedures</div>
                      <div style={{ textAlign: 'right', fontWeight: 'bold', color: '#28a745' }}>{quizScores[3] || 0}%</div>
                      
                      <div style={{ textAlign: 'left', fontWeight: '500' }}>Course 4 - Financial Literacy</div>
                      <div style={{ textAlign: 'right', fontWeight: 'bold', color: '#28a745' }}>{quizScores[4] || 0}%</div>
                    </div>
                    <div style={{ 
                      marginTop: '12px', 
                      paddingTop: '10px', 
                      borderTop: '2px solid #1e3c72',
                      fontSize: '15px',
                      fontWeight: 'bold',
                      color: '#1e3c72',
                      display: 'flex',
                      justifyContent: 'space-between'
                    }}>
                      <span>Average Score:</span>
                      <span>{Math.round(averageScore)}%</span>
                    </div>
                  </div>
                  
                  {/* Bottom Section */}
                  <div style={{
                    margin: '15px 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '15px',
                    padding: '15px 12px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    borderRadius: '8px',
                    border: '1px solid rgba(30, 60, 114, 0.2)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                  }}>
                    {/* Issued Date */}
                    <div style={{ textAlign: 'center', flex: 1 }}>
                      <div style={{
                        fontSize: '12px',
                        margin: '3px 0',
                        color: '#4a5568',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.3px'
                      }}>Issued Date:</div>
                      <div style={{
                        fontSize: '14px',
                        fontWeight: 'bold',
                        margin: '4px 0',
                        color: '#1e3c72',
                        textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                      }}>
                        {new Date().toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </div>
                    </div>

                    {/* QR Code */}
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        padding: '8px',
                        backgroundColor: 'white',
                        border: '2px solid #1e3c72',
                        borderRadius: '6px',
                        boxShadow: '0 2px 8px rgba(30, 60, 114, 0.3)'
                      }}>
                        <QRCodeSVG
                          value={(() => {
                            const certificateId = `NTPIP-COMPLETE-${new Date().getFullYear()}-${user?.uid?.substring(0, 8).toUpperCase() || Math.random().toString(36).substr(2, 8).toUpperCase()}`
                            const currentDomain = window.location.origin
                            return `${currentDomain}/verify?cert=${certificateId}`
                          })()}
                          size={70}
                          level="H"
                          includeMargin={false}
                          fgColor="#1e3c72"
                          bgColor="#ffffff"
                        />
                      </div>
                      <div style={{
                        fontSize: '9px',
                        fontWeight: 'bold',
                        color: '#1e3c72',
                        marginTop: '4px',
                        letterSpacing: '0.3px'
                      }}>VERIFY</div>
                    </div>

                    {/* Certificate ID */}
                    <div style={{ textAlign: 'center', flex: 1 }}>
                      <div style={{
                        fontSize: '12px',
                        margin: '3px 0',
                        color: '#4a5568',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.3px'
                      }}>Certificate ID:</div>
                      <div style={{
                        fontSize: '13px',
                        fontWeight: 'bold',
                        margin: '4px 0',
                        fontFamily: "'Courier New', monospace",
                        color: '#1e3c72'
                      }}>
                        NTPIP-ALL-{Date.now().toString().slice(-12)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="cert-actions">
              <button className="print-cert-button" onClick={handlePrintCertificate}>
                <span>🖨️</span> Print Certificate
              </button>
              <button className="back-courses-button" onClick={handleBackToCourses}>
                <span>📚</span> Back to Courses
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default CompleteCert

