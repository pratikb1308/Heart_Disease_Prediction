import React from 'react'
import { useNavigate } from 'react-router-dom'
import './WelcomePage.css'

function WelcomePage() {
  const navigate = useNavigate()

  return (
    <div className="welcome-heartsense-container">
      <div className="welcome-top-circle"></div>

      <div className="welcome-card-outer">
        <div className="welcome-card-inner">
          <div className="welcome-heart-icon">💓</div>
          <h1 className="welcome-heartsense-title">HeartSense AI</h1>
          <p className="welcome-heartsense-subtitle">
            Your Personal Heart Health Companion
          </p>

          <p className="welcome-heartsense-description">
            HeartSense AI is a smart healthcare app that helps you monitor and
            protect your heart.
            <br />
            <br />
            <strong>Key Features:</strong>
          </p>

          <div className="welcome-features">
            <p className="welcome-feature">
              • Predict risk of heart disease using AI
            </p>
            <p className="welcome-feature">
              • Track blood pressure and other vital signs
            </p>
            <p className="welcome-feature">• Get personalized health tips</p>
            <p className="welcome-feature">• Keep a history of your reports</p>
          </div>

          <button
            className="welcome-cta-button"
            onClick={() => navigate('/ecg')}
          >
            Get Started
          </button>
        </div>
      </div>

      <div className="welcome-bottom-circle"></div>
    </div>
  )
}

export default WelcomePage
