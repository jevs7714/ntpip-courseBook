import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { courseProgressApiService } from '../services/courseProgressApi'
// import { quizResultApiService } from '../services/quizResultApi'
// import { enrollmentApiService } from '../services/enrollmentApi'
import depedLogo from '../assets/Logo-DepEd-1 2.png'
import './verifyCert.css'

interface CertificateData {
  isValid: boolean
  certificateId: string
  userName: string
  courseTitle: string
  completionDate: string
  score: number
  status: string
  message: string
}

const VerifyCert: React.FC = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [certificateData, setCertificateData] = useState<CertificateData | null>(null)

  useEffect(() => {
    const verifyCertificate = async () => {
      try {
        const certId = searchParams.get('cert')
        
        if (!certId) {
          setCertificateData({
            isValid: false,
            certificateId: 'N/A',
            userName: 'N/A',
            courseTitle: 'N/A',
            completionDate: 'N/A',
            score: 0,
            status: 'error',
            message: 'No certificate ID provided. Please scan a valid certificate QR code.'
          })
          setLoading(false)
          return
        }

        console.log('🔍 Verifying certificate:', certId)

        // Call the backend API to verify the certificate
        const response = await courseProgressApiService.verifyCertificate(certId)

        if (response.success && response.data) {
          // Certificate is valid - use real data from database
          setCertificateData({
            isValid: true,
            certificateId: response.data.certificateId,
            userName: response.data.userName,
            courseTitle: response.data.courseTitle,
            completionDate: response.data.completionDate,
            score: response.data.score,
            status: 'verified',
            message: `This certificate has been verified as authentic. ${response.data.userName} successfully completed ${response.data.courseTitle} with a score of ${response.data.score}%.`
          })
          console.log('✅ Certificate verified successfully')
        } else {
          // Certificate is invalid
          setCertificateData({
            isValid: false,
            certificateId: certId,
            userName: 'N/A',
            courseTitle: 'N/A',
            completionDate: 'N/A',
            score: 0,
            status: 'error',
            message: response.message || 'Certificate not found. This certificate may be invalid, fraudulent, or has been revoked.'
          })
          console.log('❌ Certificate verification failed:', response.message)
        }
        
      } catch (error) {
        console.error('❌ Verification error:', error)
        setCertificateData({
          isValid: false,
          certificateId: searchParams.get('cert') || 'N/A',
          userName: 'N/A',
          courseTitle: 'N/A',
          completionDate: 'N/A',
          score: 0,
          status: 'error',
          message: 'An error occurred while verifying the certificate. Please try again later or contact support.'
        })
      } finally {
        setLoading(false)
      }
    }

    verifyCertificate()
  }, [searchParams])

  return (
    <div className="verify-cert-page">
      {/* Header */}
      <header className="verify-header">
        <div className="verify-header-content">
          <img src={depedLogo} alt="DepEd Logo" className="verify-logo" />
          <div className="verify-title-section">
            <h1>Certificate Verification</h1>
            <p>Department of Education - NTPIP</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="verify-main">
        <div className="verify-container">
          {loading ? (
            <div className="verify-loading">
              <div className="loading-spinner"></div>
              <p>Verifying certificate...</p>
            </div>
          ) : certificateData ? (
            <div className={`verify-card ${certificateData.isValid ? 'valid' : 'invalid'}`}>
              {/* Status Icon */}
              <div className="verify-icon">
                {certificateData.isValid ? (
                  <div className="icon-success">
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="#28a745" strokeWidth="2" fill="#d4edda"/>
                      <path d="M8 12l2 2 4-4" stroke="#28a745" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                ) : (
                  <div className="icon-error">
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="#dc3545" strokeWidth="2" fill="#f8d7da"/>
                      <path d="M15 9l-6 6M9 9l6 6" stroke="#dc3545" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                )}
              </div>

              {/* Status Title */}
              <h2 className="verify-status-title">
                {certificateData.isValid ? 'Certificate Verified ✓' : 'Certificate Invalid ✗'}
              </h2>

              {/* Message */}
              <p className="verify-message">{certificateData.message}</p>

              {/* Certificate Details */}
              <div className="verify-details">
                <div className="detail-row">
                  <span className="detail-label">Certificate ID:</span>
                  <span className="detail-value">{certificateData.certificateId}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Status:</span>
                  <span className={`detail-badge ${certificateData.status}`}>
                    {certificateData.status.toUpperCase()}
                  </span>
                </div>
                {certificateData.isValid && (
                  <>
                    <div className="detail-row">
                      <span className="detail-label">Certificate Holder:</span>
                      <span className="detail-value">{certificateData.userName}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Course:</span>
                      <span className="detail-value">{certificateData.courseTitle}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Completion Date:</span>
                      <span className="detail-value">{certificateData.completionDate}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Quiz Score:</span>
                      <span className="detail-value" style={{ 
                        color: certificateData.score >= 80 ? '#28a745' : '#dc3545',
                        fontWeight: '900'
                      }}>
                        {certificateData.score}%
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Issued By:</span>
                      <span className="detail-value">Department of Education - NTPIP</span>
                    </div>
                  </>
                )}
              </div>

              {/* Verification Notice */}
              <div className="verify-notice">
                <p>
                  <strong>Note:</strong> This verification confirms the authenticity of the certificate 
                  issued by the Department of Education's Non-Teaching Personnel Induction Program (NTPIP).
                </p>
              </div>

              {/* Action Buttons */}
              <div className="verify-actions">
                <button 
                  className="btn-primary" 
                  onClick={() => navigate('/')}
                >
                  Go to Homepage
                </button>
              </div>
            </div>
          ) : (
            <div className="verify-card invalid">
              <h2>No Certificate Data</h2>
              <p>Unable to load certificate information.</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="verify-footer">
        <p>&copy; {new Date().getFullYear()} Department of Education. All rights reserved.</p>
        <p>For inquiries, contact: ntpip@deped.gov.ph</p>
      </footer>
    </div>
  )
}

export default VerifyCert

