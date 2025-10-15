import { useState } from 'react'
import DashNav from '../navigation/dashNav'
import './calendar.css'

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month')

  // Sample events data
  const events = [
    {
      id: 1,
      title: "Course Enrollment Deadline",
      date: new Date(2025, 0, 15),
      time: "11:59 PM",
      type: "deadline",
      description: "Last day to enroll in Professional Ethics course"
    },
    {
      id: 2,
      title: "Leadership Training Session",
      date: new Date(2025, 0, 20),
      time: "9:00 AM - 12:00 PM",
      type: "training",
      description: "In-person leadership development workshop"
    },
    {
      id: 3,
      title: "Digital Learning Webinar",
      date: new Date(2025, 0, 25),
      time: "2:00 PM - 4:00 PM",
      type: "webinar",
      description: "Online session on digital learning technologies"
    },
    {
      id: 4,
      title: "Assessment Module Due",
      date: new Date(2025, 0, 30),
      time: "11:59 PM",
      type: "assignment",
      description: "Submit Student Assessment & Evaluation module"
    }
  ]

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'deadline':
        return '#dc3545'
      case 'training':
        return '#28a745'
      case 'webinar':
        return '#007bff'
      case 'assignment':
        return '#ffc107'
      default:
        return '#6c757d'
    }
  }

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'deadline':
        return '⏰'
      case 'training':
        return '🎓'
      case 'webinar':
        return '💻'
      case 'assignment':
        return '📝'
      default:
        return '📅'
    }
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()
    
    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
      days.push(null)
    }
    
    // Add all days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }
    
    return days
  }

  const getEventsForDate = (date: Date) => {
    return events.filter(event => 
      event.date.toDateString() === date.toDateString()
    )
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      year: 'numeric' 
    })
  }

  const formatDay = (date: Date | null) => {
    if (!date) return ''
    return date.getDate().toString()
  }

  const isToday = (date: Date | null) => {
    if (!date) return false
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isSelected = (date: Date | null) => {
    if (!date) return false
    return selectedDate && date.toDateString() === selectedDate.toDateString()
  }

  return (
    <div className="calendar-page">
      <DashNav activePage="calendar" />
      
      {/* Main Content */}
      <div className="calendar-main-content">
        <main className="calendar-content">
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
                }}>Professional Calendar</h1>
                <p style={{ 
                  color: 'white',
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  fontSize: '1.2rem',
                  margin: '0',
                  lineHeight: '1.6',
                  fontFamily: 'inherit'
                }}>
                  Manage your training schedule, deadlines, and professional development events
                </p>
              </div>
              <div className="header-actions">
                <button className="add-event-button">
                  <span className="add-icon">➕</span>
                  Add Event
                </button>
                <button className="export-button">
                  <span className="export-icon">📤</span>
                  Export
                </button>
              </div>
            </div>
          </section>

          {/* Calendar Controls */}
          <section className="calendar-controls">
            <div className="controls-left">
              <div className="view-mode-selector">
                <button 
                  className={`view-mode-btn ${viewMode === 'month' ? 'active' : ''}`}
                  onClick={() => setViewMode('month')}
                >
                  Month
                </button>
                <button 
                  className={`view-mode-btn ${viewMode === 'week' ? 'active' : ''}`}
                  onClick={() => setViewMode('week')}
                >
                  Week
                </button>
                <button 
                  className={`view-mode-btn ${viewMode === 'day' ? 'active' : ''}`}
                  onClick={() => setViewMode('day')}
                >
                  Day
                </button>
              </div>
            </div>
            
            <div className="controls-center">
              <button 
                className="nav-btn prev"
                onClick={() => navigateMonth('prev')}
              >
                ‹
              </button>
              <h2 className="current-month">{formatDate(currentDate)}</h2>
              <button 
                className="nav-btn next"
                onClick={() => navigateMonth('next')}
              >
                ›
              </button>
            </div>
            
            <div className="controls-right">
              <button 
                className="today-btn"
                onClick={() => setCurrentDate(new Date())}
              >
                Today
              </button>
            </div>
          </section>

          {/* Calendar Grid */}
          <section className="calendar-grid-section">
            <div className="calendar-grid">
              {/* Day Headers */}
              <div className="day-headers">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="day-header">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Calendar Days */}
              <div className="calendar-days">
                {getDaysInMonth(currentDate).map((date, index) => (
                  <div 
                    key={index}
                    className={`calendar-day ${!date ? 'empty' : ''} ${isToday(date) ? 'today' : ''} ${isSelected(date) ? 'selected' : ''}`}
                    onClick={() => date && setSelectedDate(date)}
                  >
                    {date && (
                      <>
                        <span className="day-number">{formatDay(date)}</span>
                        <div className="day-events">
                          {getEventsForDate(date).slice(0, 2).map(event => (
                            <div 
                              key={event.id}
                              className="day-event"
                              style={{ backgroundColor: getEventTypeColor(event.type) }}
                            >
                              <span className="event-icon">{getEventTypeIcon(event.type)}</span>
                              <span className="event-title">{event.title}</span>
                            </div>
                          ))}
                          {getEventsForDate(date).length > 2 && (
                            <div className="more-events">
                              +{getEventsForDate(date).length - 2} more
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Selected Date Events */}
          {selectedDate && (
            <section className="selected-date-events">
              <h2 className="section-title">
                Events for {selectedDate.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h2>
              <div className="events-list">
                {getEventsForDate(selectedDate).length > 0 ? (
                  getEventsForDate(selectedDate).map(event => (
                    <div key={event.id} className="event-card">
                      <div className="event-header">
                        <div className="event-type-badge" style={{ backgroundColor: getEventTypeColor(event.type) }}>
                          <span className="event-type-icon">{getEventTypeIcon(event.type)}</span>
                          <span className="event-type-text">{event.type}</span>
                        </div>
                        <span className="event-time">{event.time}</span>
                      </div>
                      <h3 className="event-title">{event.title}</h3>
                      <p className="event-description">{event.description}</p>
                      <div className="event-actions">
                        <button className="event-action-btn">Edit</button>
                        <button className="event-action-btn">Delete</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-events">
                    <span className="no-events-icon">📅</span>
                    <p>No events scheduled for this date</p>
                    <button className="add-event-btn">Add Event</button>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Upcoming Events */}
          <section className="upcoming-events">
            <h2 className="section-title">Upcoming Events</h2>
            <div className="upcoming-events-grid">
              {events
                .filter(event => event.date > new Date())
                .sort((a, b) => a.date.getTime() - b.date.getTime())
                .slice(0, 4)
                .map(event => (
                  <div key={event.id} className="upcoming-event-card">
                    <div className="event-date">
                      <span className="event-day">{event.date.getDate()}</span>
                      <span className="event-month">{event.date.toLocaleDateString('en-US', { month: 'short' })}</span>
                    </div>
                    <div className="event-details">
                      <h3 className="event-title">{event.title}</h3>
                      <p className="event-time">{event.time}</p>
                      <div className="event-type" style={{ color: getEventTypeColor(event.type) }}>
                        {getEventTypeIcon(event.type)} {event.type}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default Calendar
