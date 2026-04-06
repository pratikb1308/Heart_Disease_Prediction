import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './AdvicePage.css'

function AdvicePage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { riskLevel } = location.state || { riskLevel: 'Low' }

  const getAdvice = () => {
    switch (riskLevel) {
      case 'Low':
        return [
          {
            icon: '✅',
            text: 'Maintain a healthy diet rich in fruits and vegetables.',
          },
          {
            icon: '✅',
            text: 'Exercise regularly, at least 30 mins/day.',
          },
          {
            icon: '✅',
            text: 'Monitor BP and heart rate weekly.',
          },
        ]
      case 'Moderate':
        return [
          {
            icon: '⚠️',
            text: 'Reduce salt, sugar, and processed foods.',
          },
          {
            icon: '⚠️',
            text: 'Exercise 30-45 mins, 5 days/week.',
          },
          {
            icon: '⚠️',
            text: 'Consult a doctor for periodic check-ups.',
          },
        ]
      case 'High':
        return [
          {
            icon: '❌',
            text: 'Consult your doctor immediately.',
          },
          {
            icon: '❌',
            text: 'Strictly follow prescribed medication.',
          },
          {
            icon: '❌',
            text: 'Monitor BP, heart rate, and cholesterol regularly.',
          },
          {
            icon: '❌',
            text: 'Avoid smoking and alcohol.',
          },
        ]
      default:
        return [{ icon: 'ℹ️', text: 'No advice available.' }]
    }
  }

  const getColor = () => {
    switch (riskLevel) {
      case 'Low':
        return '#22c55e'
      case 'Moderate':
        return '#facc15'
      case 'High':
        return '#ef4444'
      default:
        return '#38bdf8'
    }
  }

  const adviceList = getAdvice()
  const color = getColor()

  return (
    <div className="advice-container">
      <div className="advice-header-card" style={{ borderColor: color }}>
        <h2 className="advice-header" style={{ color }}>
          Your Health Advice
        </h2>
        <p className="advice-risk-level" style={{ color }}>
          Risk Level: {riskLevel}
        </p>
      </div>

      <div className="advice-advice-container">
        {adviceList.map((item, index) => (
          <div
            key={index}
            className="advice-advice-card"
            style={{ borderLeftColor: color }}
          >
            <p className="advice-advice-text">
              <span className="advice-icon">{item.icon} </span>
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <button
        className="advice-button"
        onClick={() => navigate('/compare')}
      >
        Go to Comparison
      </button>
    </div>
  )
}

export default AdvicePage

