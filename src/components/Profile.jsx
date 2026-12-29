import { useLocation, useNavigate } from 'react-router-dom'
import './Profile.css'

const fieldLabels = {
  fullName: 'Full Name',
  email: 'Email',
  password: 'Password',
  phone: 'Phone Number',
}

function formatLabel(key) {
  return fieldLabels[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())
}

export default function Profile() {
  const location = useLocation()
  const navigate = useNavigate()
  const user = location.state

  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-card empty-state">
          <div className="brand-badge">AI</div>
          <h1>No User Data</h1>
          <p>Please complete the registration form to view your profile.</p>
          <button
            type="button"
            className="back-btn"
            onClick={() => navigate('/')}
          >
            Go to Registration
          </button>
        </div>
      </div>
    )
  }

  const displayFields = Object.entries(user)

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="brand-badge">AI</div>
          <h1>Welcome, {user.fullName}!</h1>
          <p>Your registration was successful. Here are your details:</p>
        </div>

        <ul className="profile-list">
          {displayFields.map(([key, value]) => (
            <li key={key} className="profile-item">
              <span className="profile-label">{formatLabel(key)}</span>
              <span className="profile-value">
                {key === 'password' ? '••••••••' : String(value)}
              </span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="back-btn"
          onClick={() => navigate('/')}
        >
          Back to Registration
        </button>
      </div>
    </div>
  )
}
