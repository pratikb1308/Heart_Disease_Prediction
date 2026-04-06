import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './FirstPage.css'

function FirstPage() {
  const navigate = useNavigate()

  // Auto redirect after 5000ms (5 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login')
    }, 5000)

    return () => clearTimeout(timer) // cleanup
  }, [navigate])

  return (
    <div className="first-page-container">
      
      {/* Heart Risk Image */}
      <img
        src="/public/heart-risk.png"   // place image in public folder
        alt="Heart Risk"
        className="first-page-logo"
        onError={(e) => {
          e.target.style.display = 'none'
        }}
      />

      <h1 className="first-page-title">HeartRiskAI</h1>

      <p className="first-page-subtitle">
        Reliable smart heart risk <br />
        clinical consultations
      </p>

      {/* Optional loading text */}
      <p className="first-page-loading">
        Redirecting to login...
      </p>

      <p className="first-page-bottom-text">
        Excellence and Commitment
      </p>
    </div>
  )
}

export default FirstPage
