import { useNavigate } from 'react-router-dom'
import { useStudents } from '../context/StudentContext.jsx'

export default function SettingsPage() {
  const navigate = useNavigate()
  const { students, resetSamples, clearAll } = useStudents()

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <h2>Settings</h2>
          <p>
            Manage locally stored student data. Everything is saved in your
            browser localStorage.
          </p>
        </div>
      </div>

      <div className="settings-grid">
        <div className="panel settings-card">
          <h3>Storage Overview</h3>
          <p className="settings-text">
            You currently have <strong>{students.length}</strong>{' '}
            {students.length === 1 ? 'student' : 'students'} saved on this
            device. No server or API is used.
          </p>
          <div className="settings-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate('/dashboard/students')}
            >
              View All Students
            </button>
          </div>
        </div>

        <div className="panel settings-card">
          <h3>Sample Data</h3>
          <p className="settings-text">
            Restore the original 5 sample students. This will replace your
            current records.
          </p>
          <div className="settings-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetSamples}
            >
              Reset to Sample Data
            </button>
          </div>
        </div>

        <div className="panel settings-card danger-card">
          <h3>Danger Zone</h3>
          <p className="settings-text">
            Permanently remove every student record from this browser.
          </p>
          <div className="settings-actions">
            <button
              type="button"
              className="btn btn-danger"
              onClick={clearAll}
              disabled={students.length === 0}
            >
              Clear All Students
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
