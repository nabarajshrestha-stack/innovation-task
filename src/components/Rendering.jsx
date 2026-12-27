import React, { useState } from 'react'
import './Rendering.css'

export default function Rendering() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [role, setRole] = useState('Customer')
  const [showProfile, setShowProfile] = useState(true)

  return (
    <div className="detail-page render-page">
      <h1>{loggedIn ? `Welcome, ${role}` : 'Please Login'}</h1>

      <div className="render-features">
        <p><strong>Status:</strong> {loggedIn ? 'Logged in' : 'Guest'}</p>
        <p><strong>Role:</strong> {loggedIn ? role : 'Guest'}</p>
        <p><strong>Access:</strong> {loggedIn ? (role === 'Admin' ? 'Full access' : 'Standard access') : 'Limited access'}</p>
      </div>

      {loggedIn ? (
        <div className="render-panel">
          <p>You can now browse products, save favorites and manage your orders.</p>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="Customer">Customer</option>
            <option value="Admin">Admin</option>
          </select>
          <button className="btn" onClick={() => setShowProfile(!showProfile)}>
            {showProfile ? 'Hide Profile' : 'Show Profile'}
          </button>
          {showProfile && (
            <div className="render-profile">
              <p><strong>Name:</strong> Aadim User</p>
              <p><strong>Role:</strong> {role}</p>
              <p><strong>Membership:</strong> Active</p>
            </div>
          )}
          {role === 'Admin' && <p className="detail-message">Admin controls enabled.</p>}
        </div>
      ) : (
        <p>Login to unlock full features and manage your account.</p>
      )}

      <button className="btn" onClick={() => setLoggedIn(!loggedIn)}>
        {loggedIn ? 'Logout' : 'Login'}
      </button>
    </div>
  )
}
