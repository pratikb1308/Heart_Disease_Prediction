import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './ProfilePage.css'

function ProfilePage() {
  const navigate = useNavigate()
  const [editable, setEditable] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [contact, setContact] = useState('')
  const [saveStatus, setSaveStatus] = useState(null)

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = () => {
    try {
      const storedProfile = localStorage.getItem('userProfile')
      if (storedProfile) {
        const data = JSON.parse(storedProfile)
        setName(data.name || '')
        setEmail(data.email || '')
        setContact(data.contact || '')
      }
    } catch (error) {
      console.error('Error loading profile:', error)
    }
  }

  const saveProfile = () => {
    if (!name || !email || !contact) {
      setSaveStatus('❌ Please fill all fields')
      setTimeout(() => setSaveStatus(null), 3000)
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setSaveStatus('❌ Please enter a valid email address')
      setTimeout(() => setSaveStatus(null), 3000)
      return
    }

    // Basic contact validation
    if (contact.length < 10) {
      setSaveStatus('❌ Please enter a valid contact number')
      setTimeout(() => setSaveStatus(null), 3000)
      return
    }

    try {
      const profileData = { name, email, contact }
      localStorage.setItem('userProfile', JSON.stringify(profileData))
      setEditable(false)
      setSaveStatus('✅ Profile updated successfully!')
      setTimeout(() => setSaveStatus(null), 3000)
    } catch (error) {
      setSaveStatus('❌ Error saving profile')
      console.error('Error saving profile:', error)
      setTimeout(() => setSaveStatus(null), 3000)
    }
  }

  const handleCancel = () => {
    loadProfile() // Reload original data
    setEditable(false)
    setSaveStatus(null)
  }

  return (
    <div className="profile-container">
      <div className="profile-content">
        <h2 className="profile-title">👤 My Profile</h2>

        <div className="profile-card">
          <div className="profile-field">
            <label className="profile-label">Full Name</label>
            <input
              type="text"
              className={`profile-input ${!editable ? 'profile-input-disabled' : ''}`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={!editable}
              placeholder="Enter your name"
            />
          </div>

          <div className="profile-field">
            <label className="profile-label">Email Address</label>
            <input
              type="email"
              className={`profile-input ${!editable ? 'profile-input-disabled' : ''}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!editable}
              placeholder="Enter your email"
            />
          </div>

          <div className="profile-field">
            <label className="profile-label">Contact Number</label>
            <input
              type="tel"
              className={`profile-input ${!editable ? 'profile-input-disabled' : ''}`}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              disabled={!editable}
              placeholder="Enter contact number"
            />
          </div>

          {saveStatus && (
            <div className="profile-status">
              <p className="profile-status-text">{saveStatus}</p>
            </div>
          )}

          <div className="profile-actions">
            {!editable ? (
              <button className="profile-edit-button" onClick={() => setEditable(true)}>
                ✏️ Edit Profile
              </button>
            ) : (
              <div className="profile-action-buttons">
                <button className="profile-save-button" onClick={saveProfile}>
                  💾 Save Changes
                </button>
                <button className="profile-cancel-button" onClick={handleCancel}>
                  ❌ Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        <button className="profile-back-button" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
      </div>
    </div>
  )
}

export default ProfilePage
