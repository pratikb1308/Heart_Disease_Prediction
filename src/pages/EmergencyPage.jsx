import React from 'react'
import { useNavigate } from 'react-router-dom'
import './EmergencyPage.css'

function EmergencyPage() {
  const navigate = useNavigate()

  const emergencyContacts = [
    { label: 'Ambulance', number: '108', color: '#d32f2f' },
    { label: 'National Emergency', number: '112', color: '#1976d2' },
    { label: 'Police', number: '100', color: '#388e3c' },
    { label: 'Fire Service', number: '101', color: '#f57c00' },
  ]

  return (
    <div className="emergency-container">
      <h2 className="emergency-title">🚨 Emergency Assistance</h2>
      <p className="emergency-subtitle">Quick help during critical health situations</p>

      <div className="emergency-buttons">
        {emergencyContacts.map((contact) => (
          <a
            key={contact.number}
            href={`tel:${contact.number}`}
            className="emergency-contact-button"
            style={{ backgroundColor: contact.color }}
          >
            <span className="contact-label">{contact.label}</span>
            <span className="contact-number">Call {contact.number}</span>
          </a>
        ))}
      </div>

      <button className="back-button" onClick={() => navigate('/dashboard')}>
        ← Back to Dashboard
      </button>
    </div>
  )
}

export default EmergencyPage
