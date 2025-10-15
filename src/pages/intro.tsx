import React from 'react'
import './courseDetails.css'

const Intro: React.FC = () => {
  return (
    <div className="course-content-section">
      <div className="course-content">
        <div className="content-page">
          <h3 className="page-title">Introduction to NTPIP</h3>
          
          <div className="introduction-section">
            <h4 className="section-heading">I. Brief History of the Philippine Education System</h4>
            <p className="welcome-text">
              Education in the Philippines has undergone several stages of development from the pre-Spanish times to the present. In meeting the needs of the society, education serves as a focus of emphases/priorities of the leadership at certain periods/epochs in our national journey as a race.
            </p>
          </div>

          <div className="session-section">
            <h4 className="session-title">Table 1. Evolution of the Official Name of Department of Education and Its Titular Head</h4>
            <div className="task-table-container">
              <div className="task-table">
                <div className="table-header">
                  <div className="header-cell">Year</div>
                  <div className="header-cell">Official Name of Department</div>
                  <div className="header-cell">Office Titular Head</div>
                  <div className="header-cell">Legal Bases</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1898</div>
                  <div className="table-cell">Department of Secretaryship of Police and Internal Peace and Order, Justice, Education and Hygiene</div>
                  <div className="table-cell">Department Secretary</div>
                  <div className="table-cell">Decree of June 23, 1898 of President Emilio Aguinaldo</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1901 – 1916</div>
                  <div className="table-cell">Department of Public Instruction</div>
                  <div className="table-cell">General Superintendent</div>
                  <div className="table-cell">Act. No. 74 of the Philippine Commission, Jan. 21, 1901</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1916 – 1942</div>
                  <div className="table-cell">Department of Public Instruction</div>
                  <div className="table-cell">Secretary</div>
                  <div className="table-cell">Organic Act Law of 1916 (Jones Law)</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1942 – 1944</div>
                  <div className="table-cell">Department of Education, Health and Public Welfare</div>
                  <div className="table-cell">Commissioner</div>
                  <div className="table-cell">Renamed by the Japanese Executive Commission, June 11, 1942</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1944</div>
                  <div className="table-cell">Department of Education, Health and Public Welfare</div>
                  <div className="table-cell">Minister</div>
                  <div className="table-cell">Renamed by Japanese-Sponsored Philippine Republic</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1944</div>
                  <div className="table-cell">Department of Public Instruction</div>
                  <div className="table-cell">Secretary</div>
                  <div className="table-cell">Renamed by Japanese-Sponsored Philippine Republic</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1945 – 1946</div>
                  <div className="table-cell">Department of Public Instruction and Information</div>
                  <div className="table-cell">Secretary</div>
                  <div className="table-cell">Renamed by the Commonwealth Government</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1946 – 1947</div>
                  <div className="table-cell">Department of Instruction</div>
                  <div className="table-cell">Secretary</div>
                  <div className="table-cell">Renamed by the Commonwealth Government</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1947 – 1975</div>
                  <div className="table-cell">Department of Education</div>
                  <div className="table-cell">Secretary</div>
                  <div className="table-cell">E.O. No. 94 October 1947 (Reorganization Act of 1947)</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1975 – 1978</div>
                  <div className="table-cell">Department of Education and Culture</div>
                  <div className="table-cell">Secretary</div>
                  <div className="table-cell">Proc. No. 1081, September 24, 1972</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1978 – 1984</div>
                  <div className="table-cell">Ministry of Education and Culture</div>
                  <div className="table-cell">Minister</div>
                  <div className="table-cell">P.D. No. 1397, June 2, 1978</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1984 – 1986</div>
                  <div className="table-cell">Ministry of Education, Culture and Sports</div>
                  <div className="table-cell">Minister</div>
                  <div className="table-cell">Education Act of 1982</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1987 – 1994</div>
                  <div className="table-cell">Department of Education, Culture and Sports</div>
                  <div className="table-cell">Secretary</div>
                  <div className="table-cell">E.O. No. 117. January 30, 1987</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">1994 – 2001</div>
                  <div className="table-cell">Department of Education, Culture and Sports</div>
                  <div className="table-cell">Secretary</div>
                  <div className="table-cell">RA 7722 and RA 7796, 1994 Trifocalization of Education Management</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">2001 – Present</div>
                  <div className="table-cell">Department of Education</div>
                  <div className="table-cell">Secretary</div>
                  <div className="table-cell">RA 9155, August 2001 (Governance of Basic Education Act)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="session-section">
            <div className="key-topic">
              <p className="topic-content">
                In 1947, by virtue of Executive Order No. 94, the Department of Instruction was changed to the Department of Education. During this period, the regulation and supervision of public and private schools belonged to the Bureau of Public and Private Schools.
              </p>
              <p className="topic-content">
                In 1972, it became the Department of Education and Culture by virtue of Proclamation 1081 and the Ministry of Education and Culture in 1978 by virtue of P.D. No. 1397. Thirteen regional offices were created, and major organizational changes were implemented in the educational system.
              </p>
              <p className="topic-content">
                The Education Act of 1982 created the Ministry of Education, Culture and Sports which later became the Department of Education, Culture and Sports in 1987 by virtue of Executive Order No. 117. The structure of DECS as embodied in EO No. 117 has practically remained unchanged until 1994 when the Commission on Higher Education (CHED), and 1995 when the Technical Education and Skills Development Authority (TESDA) were established to supervise tertiary degree programs and non-degree technical-vocational programs, respectively.
              </p>
              <p className="topic-content">
                The Congressional Commission on Education (EDCOM) report provided the impetus for Congress to pass RA 7722 and RA 7796 in 1994 creating the Commission on Higher Education (CHED) and the Technical Education and Skills Development Authority (TESDA), respectively.
              </p>
              <p className="topic-content">
                The trifocal education system refocused DECS' mandate to basic education which covers elementary, secondary and non-formal education, including culture and sports. TESDA now administers the post-secondary, middle-level manpower training and development while CHED is responsible for higher education.
              </p>
              <p className="topic-content">
                In August 2001, Republic Act 9155, otherwise called the Governance of Basic Education Act, was passed transforming the name of the Department of Education, Culture and Sports (DECS) to the Department of Education (DepEd) and redefining the role of field offices (regional offices, division offices, district offices and schools). RA 9155 provides the overall framework for (i) school head empowerment by strengthening their leadership roles and (ii) school-based management within the context of transparency and local accountability. The goal of basic education is to provide the school age population and young adults with skills, knowledge, and values to become caring, self-reliant, productive and patriotic citizens.
              </p>
            </div>
          </div>

          <div className="required-task-section">
            <h4 className="task-title">Session 1 – The DepEd's Mandate</h4>
            <p className="task-description">As a newly non-teaching personnel in DepEd, what can you contribute to:</p>
            
            <div className="open-question-section">
              <div className="question-item">
                <label className="question-label">
                  a. Offer assistance proactively?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={10}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  b. Support programs and activities that promote organization welfare?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={12}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  c. Respond to the needs of the organization?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={10}
                ></textarea>
              </div>
            </div>
          </div>

          <div className="required-task-section">
            <h4 className="task-title">Session 2: Vision, Mission, and Core Values</h4>
            <p className="task-description">As a new non-teaching personnel, what are your visions for yourself, for your job, and your DepEd community?</p>
            
            <div className="task-table-container">
              <div className="task-table">
                <div className="table-header">
                  <div className="header-cell">SELF</div>
                  <div className="header-cell">JOB</div>
                  <div className="header-cell">DepEd Community</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">
                    <textarea
                      className="table-input"
                      placeholder="Your vision for yourself..."
                      rows={20}
                    ></textarea>
                  </div>
                  <div className="table-cell">
                    <textarea
                      className="table-input"
                      placeholder="Your vision for your job..."
                      rows={20}
                    ></textarea>
                  </div>
                  <div className="table-cell">
                    <textarea
                      className="table-input"
                      placeholder="Your vision for DepEd community..."
                      rows={20}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="required-task-section">
            <h4 className="task-title">Key Topic 1: DepEd's Vision</h4>
            
            <div className="open-question-section">
              <div className="question-item">
                <label className="question-label">
                  <strong>Scenario 1:</strong> As a school administrative officer, you notice that several teachers are struggling to meet the diverse needs of students, especially those with special needs. The school aims to promote inclusive education aligned with the DepEd vision of producing globally competitive and morally upright Filipinos.
                </label>
                <label className="question-label" style={{ marginTop: '1rem' }}>
                  Questions:
                </label>
                <label className="question-label" style={{ marginTop: '0.5rem' }}>
                  1. How can you, as a non-teaching personnel, support the school's efforts to promote inclusive education and uphold DepEd's vision?
                </label>
                <label className="question-label">
                  2. What specific actions or programs can you implement?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={15}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  <strong>Scenario 2:</strong> You are a non-teaching personnel responsible for maintaining school facilities. A classroom's electrical system malfunctions, affecting students' ability to attend online classes. How would you ensure that the issue is addressed promptly while aligning with DepEd's vision of quality basic education?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={12}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  <strong>Scenario 3:</strong> As a non-teaching staff member in charge of school supplies, you notice a significant shortage of learning materials that could hinder students' learning experience. What steps would you take to ensure that the resources are replenished efficiently, supporting DepEd's vision of equitable access to quality education?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={12}
                ></textarea>
              </div>
            </div>
          </div>

          <div className="required-task-section">
            <h4 className="task-title">Key Topic 2: DepEd's Mission</h4>
            
            <div className="open-question-section">
              <div className="question-item">
                <label className="question-label">
                  <strong>Scenario 1:</strong> You are a non-teaching staff member in charge of school supplies and resources. A teacher requests additional materials to support students with diverse learning needs. How can you assist in ensuring equitable access to resources, aligning with DepEd's mission to provide quality education for all?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={12}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  <strong>Scenario 2:</strong> As a school administrative staff, you observe that some students are frequently absent due to lack of proper documentation or support. What steps can you take to help ensure these students stay in school and receive the education they deserve, reflecting DepEd's goal of inclusive education?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={12}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  <strong>Scenario 3:</strong> You are part of the school maintenance team, responsible for the cleanliness and safety of the school environment. How does your role contribute to creating a conducive learning atmosphere that supports the DepEd mission of nurturing holistic learners?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={12}
                ></textarea>
              </div>
            </div>
          </div>

          <div className="required-task-section">
            <h4 className="task-title">Key Topic 3: The DepEd Core Values</h4>
            
            <div className="open-question-section">
              <div className="question-item">
                <label className="question-label">
                  <strong>Scenario 1: MAKA-DIYOS</strong>
                </label>
                <label className="question-label" style={{ marginTop: '0.5rem' }}>
                  You are asked to assist in a school activity that involves sharing resources with neighboring schools, but some supplies are limited. How would you practice Maka-Diyos by ensuring fairness and honesty in your actions, upholding the values of honesty and service?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={14}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  <strong>Scenario 2: MAKATAO</strong>
                </label>
                <label className="question-label" style={{ marginTop: '0.5rem' }}>
                  You notice a fellow non-teaching personnel struggling to carry heavy supplies for the school. How would you demonstrate the core value of Makatao in this situation?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={14}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  <strong>Scenario 3: MAKAKALIKASAN</strong>
                </label>
                <label className="question-label" style={{ marginTop: '0.5rem' }}>
                  You notice that the school office generates a significant amount of paper waste daily, including outdated notices and unused forms. How would you demonstrate Makakalikasan in handling this situation?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={14}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  <strong>Scenario 4: MAKABANSA</strong>
                </label>
                <label className="question-label" style={{ marginTop: '0.5rem' }}>
                  You notice that a fellow non-teaching staff member has been consistently arriving late and completing their assigned tasks superficially. How would you address this situation while upholding DepEd's core value of Makabansa, ensuring that integrity and accountability are maintained?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Type your answer here..."
                  rows={18}
                ></textarea>
              </div>
            </div>
          </div>

          <div className="required-task-section">
            <h4 className="task-title">Required Task 2: Pledge of Commitment (Portfolio Output)</h4>
            <p className="task-description">
              Write your own pledge of commitment in support to DepEd Vision, Mission and Core Values. You may write your statements in 3-5 sentences.
            </p>
            
            <div className="open-question-section">
              <div className="question-item">
                <label className="question-label">
                  DepEd Vision
                </label>
                <textarea
                  className="question-input"
                  placeholder="Write your pledge of commitment to DepEd Vision (3-5 sentences)..."
                  rows={8}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  DepEd Mission
                </label>
                <textarea
                  className="question-input"
                  placeholder="Write your pledge of commitment to DepEd Mission (3-5 sentences)..."
                  rows={8}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  DepEd Core Values
                </label>
                <textarea
                  className="question-input"
                  placeholder="Write your pledge of commitment to DepEd Core Values (3-5 sentences)..."
                  rows={12}
                ></textarea>
              </div>
            </div>
          </div>

          <div className="required-task-section">
            <h4 className="task-title">Required Task 3: Reflection</h4>
            <p className="task-description">
              After going through this module, (DepEd Mandate, Vision, Mission and Core Values), answer the following questions. Write your responses in 3-5 sentences.
            </p>
            
            <div className="open-question-section">
              <div className="question-item">
                <label className="question-label">
                  1. In what ways has this module helped you reflect on the Vision, Mission and Core Values, of the Department of Education?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Write your reflection here (3-5 sentences)..."
                  rows={10}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  2. How has this module helped you clarify your vision and motivations in serving DepEd better and in promoting a learner-centered environment for them?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Write your reflection here (3-5 sentences)..."
                  rows={12}
                ></textarea>
              </div>

              <div className="question-item">
                <label className="question-label">
                  3. What are your personal beliefs and values that are aligned with the DepEd's Vision, Mission, Core Values?
                </label>
                <textarea
                  className="question-input"
                  placeholder="Write your reflection here (3-5 sentences)..."
                  rows={10}
                ></textarea>
              </div>
            </div>
          </div>

          <div className="required-task-section">
            <h4 className="task-title">Session 4 – The Philippine Professional Standards for Teachers</h4>
            <h5 className="topic-title">Required Task 1: Video Viewing</h5>
            <p className="task-description">
              Click here or go to <strong>Hiring Guidelines for Non-Teaching Positions in DepEd | DepEd 7 s., 2023</strong> to watch the DepEd Non-Teaching Personnel position.
            </p>
            <p className="task-description">
              Use the table below to take note of important information as seen in the video.
            </p>

            <div className="task-table-container">
              <div className="task-table">
                <div className="table-header">
                  <div className="header-cell">What I learned from watching the said Video</div>
                  <div className="header-cell">What else I want to know about the NTP's information that need clarification</div>
                </div>

                <div className="table-row">
                  <div className="table-cell">
                    <textarea
                      className="table-input"
                      placeholder="What you learned from the video..."
                      rows={15}
                    ></textarea>
                  </div>
                  <div className="table-cell">
                    <textarea
                      className="table-input"
                      placeholder="What you want to know more about..."
                      rows={15}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="required-task-section">
            <h4 className="task-title">Oath of Promoting Trust and Fairness (Output for Portfolio)</h4>
            <p className="task-description">
              Accomplish the oath below and write three tasks you intend to do that will help you promote trust and fairness in your own respective job.
            </p>

            <div className="key-topic" style={{ 
              padding: '2rem', 
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              border: '3px solid #1e3c72',
              borderRadius: '15px',
              marginBottom: '2rem'
            }}>
              <h5 className="topic-title" style={{ 
                textAlign: 'center', 
                fontSize: '1.5rem',
                color: '#1e3c72',
                marginBottom: '1.5rem',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                OATH OF PROMOTING TRUST AND FAIRNESS
              </h5>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <p className="topic-content" style={{ textAlign: 'justify', lineHeight: '1.8' }}>
                  I, <input 
                    type="text" 
                    placeholder="Your Full Name" 
                    style={{ 
                      border: 'none',
                      borderBottom: '2px solid #1e3c72',
                      padding: '0.25rem 0.5rem',
                      fontSize: '1rem',
                      fontWeight: '600',
                      minWidth: '300px',
                      background: 'transparent'
                    }} 
                  /> a newly hired non-teaching personnel of DepEd SDO Toledo City, do solemnly swear to abide by the following tasks on promoting trust and fairness to my job:
                </p>
              </div>

              <div style={{ marginLeft: '2rem', marginBottom: '1rem' }}>
                <p className="topic-content" style={{ marginBottom: '0.5rem' }}>
                  <strong>a. Uphold Integrity</strong>
                </p>
                <p className="topic-content" style={{ marginLeft: '1rem', fontStyle: 'italic' }}>
                  I will demonstrate honesty and transparency in all my actions, decisions, and interactions with my job.
                </p>
              </div>

              <div style={{ marginLeft: '2rem', marginBottom: '1rem' }}>
                <p className="topic-content" style={{ marginBottom: '0.5rem' }}>
                  <strong>b. Ensure Equality</strong>
                </p>
                <p className="topic-content" style={{ marginLeft: '1rem', fontStyle: 'italic' }}>
                  I will treat all my co-employees with respect and dignity, providing equal opportunities for their growth and development, regardless of their background or abilities.
                </p>
              </div>

              <div style={{ marginLeft: '2rem', marginBottom: '2rem' }}>
                <p className="topic-content" style={{ marginBottom: '0.5rem' }}>
                  <strong>c. Promote Fair Assessment</strong>
                </p>
                <p className="topic-content" style={{ marginLeft: '1rem', fontStyle: 'italic' }}>
                  I will be impartial and unbiased in assessing the work and performance of each employee, focusing on their individual progress and achievements.
                </p>
              </div>

              <div style={{ 
                marginTop: '3rem', 
                textAlign: 'center',
                borderTop: '2px solid #1e3c72',
                paddingTop: '1.5rem'
              }}>
                <div style={{ 
                  display: 'inline-block',
                  borderBottom: '2px solid #1e3c72',
                  minWidth: '300px',
                  paddingBottom: '0.5rem',
                  marginBottom: '0.5rem'
                }}>
                  <input 
                    type="text" 
                    placeholder="Your Signature / Type Your Name" 
                    style={{ 
                      border: 'none',
                      textAlign: 'center',
                      fontSize: '1rem',
                      fontWeight: '600',
                      width: '100%',
                      background: 'transparent'
                    }} 
                  />
                </div>
                <p className="topic-content" style={{ fontWeight: '600', fontSize: '0.9rem' }}>
                  (Signature over Printed Name)
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Intro
