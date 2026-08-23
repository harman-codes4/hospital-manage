import { useState } from 'react'
import PageHeaderBg from '../components/PageHeaderBg'
import './Dashboard.css'

const patient = {
  name: "Rajesh Kumar",
  id: "PAT-2024-1089",
  age: 34,
  gender: "Male",
  bloodGroup: "B+",
  phone: "+1 (555) 234-5678",
  email: "rajesh.kumar@email.com",
  address: "456 Oak Street, Medical City",
  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
}

const vitals = [
  { label: "Blood Pressure", value: "120/80", unit: "mmHg", status: "Normal", color: "#e74c3c" },
  { label: "Heart Rate", value: "72", unit: "bpm", status: "Normal", color: "#e91e63" },
  { label: "Temperature", value: "98.6", unit: "°F", status: "Normal", color: "#ff9800" },
  { label: "Blood Sugar", value: "95", unit: "mg/dL", status: "Normal", color: "#9c27b0" },
  { label: "SpO2", value: "98", unit: "%", status: "Normal", color: "#2196f3" },
  { label: "Weight", value: "72", unit: "kg", status: "Healthy", color: "#4caf50" },
]

const appointments = [
  { id: 1, doctor: "Dr. Sarah Johnson", specialization: "Cardiologist", date: "2026-08-25", time: "10:00 AM", status: "Upcoming" },
  { id: 2, doctor: "Dr. Emily Rodriguez", specialization: "Pediatrician", date: "2026-09-02", time: "02:30 PM", status: "Upcoming" },
  { id: 3, doctor: "Dr. Michael Chen", specialization: "Neurologist", date: "2026-07-15", time: "11:00 AM", status: "Completed" },
  { id: 4, doctor: "Dr. Priya Patel", specialization: "Dermatologist", date: "2026-06-20", time: "03:00 PM", status: "Completed" },
]

const records = [
  { id: 1, title: "Annual Health Checkup", date: "2026-07-15", type: "Checkup", result: "Normal" },
  { id: 2, title: "Blood Test - CBC", date: "2026-07-15", type: "Lab Report", result: "All values within range" },
  { id: 3, title: "ECG Report", date: "2026-07-15", type: "Diagnostic", result: "Normal sinus rhythm" },
  { id: 4, title: "Chest X-Ray", date: "2026-06-20", type: "Imaging", result: "No abnormalities" },
  { id: 5, title: "Lipid Profile", date: "2026-06-10", type: "Lab Report", result: "Cholesterol slightly elevated" },
  { id: 6, title: "Eye Examination", date: "2026-05-22", type: "Checkup", result: "Vision 20/20 - Perfect" },
]

const prescriptions = [
  { id: 1, medicine: "Amlodipine 5mg", dosage: "Once daily", duration: "30 days", prescribedBy: "Dr. Sarah Johnson", time: "Morning", status: "Active", progress: 65 },
  { id: 2, medicine: "Vitamin D3 1000IU", dosage: "Once daily", duration: "60 days", prescribedBy: "Dr. Sarah Johnson", time: "After meal", status: "Active", progress: 40 },
  { id: 3, medicine: "Metformin 500mg", dosage: "Twice daily", duration: "30 days", prescribedBy: "Dr. Michael Chen", time: "With meals", status: "Completed", progress: 100 },
  { id: 4, medicine: "Cetirizine 10mg", dosage: "Once daily", duration: "15 days", prescribedBy: "Dr. Priya Patel", time: "Night", status: "Completed", progress: 100 },
]

const reminders = [
  { id: 1, text: "Take Amlodipine after breakfast", time: "8:00 AM", done: true },
  { id: 2, text: "Blood sugar check - Fasting", time: "7:00 AM", done: true },
  { id: 3, text: "Evening walk - 30 minutes", time: "6:00 PM", done: false },
  { id: 4, text: "Take Metformin with dinner", time: "8:00 PM", done: false },
]

const activityData = [
  { day: "Mon", steps: 6500 }, { day: "Tue", steps: 8200 },
  { day: "Wed", steps: 5400 }, { day: "Thu", steps: 9100 },
  { day: "Fri", steps: 7300 }, { day: "Sat", steps: 4500 },
  { day: "Sun", steps: 3800 },
]

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [toggledReminders, setToggledReminders] = useState(
    reminders.reduce((acc, r) => ({ ...acc, [r.id]: r.done }), {})
  )

  const upcoming = appointments.filter(a => a.status === 'Upcoming').length
  const completed = appointments.filter(a => a.status === 'Completed').length
  const activeMeds = prescriptions.filter(p => p.status === 'Active').length

  return (
    <div className="dash">
      <div className="dash-header">
        <PageHeaderBg />
        <div className="container">
          <div className="dash-welcome">
            <img src={patient.image} alt={patient.name} className="dash-avatar" />
            <div>
              <h1>Welcome back, {patient.name.split(' ')[0]} 👋</h1>
              <p>Here's your health overview</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="dash-layout">
          <aside className="dash-sidebar">
            <div className="dash-patient-card">
              <img src={patient.image} alt={patient.name} />
              <h3>{patient.name}</h3>
              <span className="dash-patient-id">{patient.id}</span>
              <div className="dash-tags">
                <span>{patient.bloodGroup}</span>
                <span>{patient.age} yrs</span>
                <span>{patient.gender}</span>
              </div>
            </div>

            <div className="dash-score">
              <div className="dash-score-ring">
                <svg viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" className="dash-score-bg" />
                  <circle cx="60" cy="60" r="50" className="dash-score-fill" strokeDasharray="280 314" />
                </svg>
                <div className="dash-score-text">
                  <span className="dash-score-num">87</span>
                  <span className="dash-score-label">Health</span>
                </div>
              </div>
            </div>

            <nav className="dash-nav">
              {[
                { key: 'overview', icon: '📊', label: 'Overview' },
                { key: 'appointments', icon: '📅', label: 'Appointments', badge: upcoming },
                { key: 'records', icon: '📁', label: 'Medical Records' },
                { key: 'prescriptions', icon: '💊', label: 'Prescriptions', badge: activeMeds },
              ].map(item => (
                <button
                  key={item.key}
                  className={`dash-nav-btn ${activeTab === item.key ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.key)}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                  {item.badge ? <span className="dash-badge">{item.badge}</span> : null}
                </button>
              ))}
            </nav>
          </aside>

          <main className="dash-main">
            {activeTab === 'overview' && (
              <div className="dash-content">
                <div className="dash-stats-row">
                  <div className="dash-stat blue">
                    <span>{upcoming}</span>
                    <p>Upcoming</p>
                  </div>
                  <div className="dash-stat green">
                    <span>{completed}</span>
                    <p>Completed</p>
                  </div>
                  <div className="dash-stat purple">
                    <span>{activeMeds}</span>
                    <p>Active Meds</p>
                  </div>
                  <div className="dash-stat orange">
                    <span>{records.length}</span>
                    <p>Records</p>
                  </div>
                </div>

                <div className="dash-section">
                  <h3>Health Vitals</h3>
                  <div className="dash-vitals">
                    {vitals.map((v, i) => (
                      <div key={i} className="dash-vital">
                        <div className="dash-vital-dot" style={{ background: v.color }}></div>
                        <div className="dash-vital-info">
                          <span className="dash-vital-label">{v.label}</span>
                          <span className="dash-vital-value">{v.value} <small>{v.unit}</small></span>
                        </div>
                        <span className="dash-vital-status">{v.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="dash-two-col">
                  <div className="dash-section">
                    <h3>Weekly Steps</h3>
                    <div className="dash-chart">
                      {activityData.map((d, i) => {
                        const max = Math.max(...activityData.map(x => x.steps))
                        return (
                          <div key={i} className="dash-bar-col">
                            <div className="dash-bar-track">
                              <div className="dash-bar-fill" style={{ height: `${(d.steps / max) * 100}%` }}></div>
                            </div>
                            <span>{d.day}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="dash-section">
                    <h3>Today's Reminders</h3>
                    <div className="dash-reminders">
                      {reminders.map(r => (
                        <div
                          key={r.id}
                          className={`dash-reminder ${toggledReminders[r.id] ? 'done' : ''}`}
                          onClick={() => setToggledReminders(p => ({ ...p, [r.id]: !p[r.id] }))}
                        >
                          <div className={`dash-check ${toggledReminders[r.id] ? 'checked' : ''}`}>
                            {toggledReminders[r.id] && '✓'}
                          </div>
                          <div>
                            <p className="dash-rem-text">{r.text}</p>
                            <span className="dash-rem-time">{r.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="dash-section">
                  <h3>Next Appointment</h3>
                  <div className="dash-next-apt">
                    <div className="dash-na-left">
                      <span className="dash-na-icon">👨‍⚕️</span>
                      <div>
                        <strong>{appointments[0].doctor}</strong>
                        <p>{appointments[0].specialization}</p>
                      </div>
                    </div>
                    <div className="dash-na-date">
                      <span className="dash-na-day">25</span>
                      <span className="dash-na-month">AUG</span>
                    </div>
                    <div className="dash-na-right">
                      <span>{appointments[0].time}</span>
                      <button className="btn btn-primary btn-sm">Details</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appointments' && (
              <div className="dash-content">
                <div className="dash-section-header">
                  <h2>My Appointments</h2>
                </div>
                <div className="dash-apt-list">
                  {appointments.map(apt => (
                    <div key={apt.id} className={`dash-apt-item ${apt.status.toLowerCase()}`}>
                      <div className="dash-apt-left">
                        <span className="dash-apt-icon">👨‍⚕️</span>
                        <div>
                          <strong>{apt.doctor}</strong>
                          <p>{apt.specialization}</p>
                        </div>
                      </div>
                      <div className="dash-apt-center">
                        <span>{apt.date}</span>
                        <span>{apt.time}</span>
                      </div>
                      <span className={`dash-apt-status ${apt.status.toLowerCase()}`}>{apt.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'records' && (
              <div className="dash-content">
                <div className="dash-section-header">
                  <h2>Medical Records</h2>
                  <button className="btn btn-primary btn-sm">+ Upload</button>
                </div>
                <div className="dash-records">
                  {records.map(r => (
                    <div key={r.id} className="dash-record">
                      <div className="dash-record-info">
                        <strong>{r.title}</strong>
                        <p>{r.type} · {r.date}</p>
                      </div>
                      <span className="dash-record-result">{r.result}</span>
                      <div className="dash-record-actions">
                        <button className="dash-record-btn">View</button>
                        <button className="dash-record-btn">Download</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'prescriptions' && (
              <div className="dash-content">
                <div className="dash-section-header">
                  <h2>My Prescriptions</h2>
                  <div className="dash-rx-summary">
                    <span className="dash-rx-active">{activeMeds} Active</span>
                    <span className="dash-rx-done">{prescriptions.length - activeMeds} Done</span>
                  </div>
                </div>
                <div className="dash-rx-list">
                  {prescriptions.map(rx => (
                    <div key={rx.id} className={`dash-rx-card ${rx.status.toLowerCase()}`}>
                      <div className="dash-rx-top">
                        <div>
                          <strong>{rx.medicine}</strong>
                          <span className={`dash-rx-status ${rx.status.toLowerCase()}`}>{rx.status}</span>
                        </div>
                        <span className="dash-rx-progress">{rx.progress}%</span>
                      </div>
                      <div className="dash-rx-bar">
                        <div className="dash-rx-bar-fill" style={{ width: `${rx.progress}%` }}></div>
                      </div>
                      <div className="dash-rx-details">
                        <span>Dosage: {rx.dosage}</span>
                        <span>Time: {rx.time}</span>
                        <span>Duration: {rx.duration}</span>
                        <span>Doctor: {rx.prescribedBy}</span>
                      </div>
                      {rx.status === 'Active' && (
                        <div className="dash-rx-actions">
                          <button className="btn btn-secondary btn-sm">Refill</button>
                          <button className="btn btn-primary btn-sm">Reminder</button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
