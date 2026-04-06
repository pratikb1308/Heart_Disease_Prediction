import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ECGVisual from '../components/ECGVisual'
import './ECGPage.css'

function ECGPage() {
  const navigate = useNavigate()
  const [heartRate, setHeartRate] = useState('85')
  const [rrInterval, setRrInterval] = useState('0.86')
  const [riskLevel, setRiskLevel] = useState('Low')
  const [statistics, setStatistics] = useState(null)
  const [ecgData, setEcgData] = useState(null)
  const [saveStatus, setSaveStatus] = useState(null)

  // Update risk level based on heart rate in real-time
  useEffect(() => {
    const hr = parseInt(heartRate) || 0
    if (hr > 100) {
      setRiskLevel('High')
    } else if (hr >= 80) {
      setRiskLevel('Moderate')
    } else if (hr > 0) {
      setRiskLevel('Low')
    }
  }, [heartRate])

  const saveECGToDB = async (hr, rr, output, rhythm, risk) => {
    try {
      // Get user info from localStorage
      let userEmail = null
      let userId = null
      try {
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
          const user = JSON.parse(storedUser)
          userEmail = user.email
          userId = user._id || user.id
        }
      } catch (error) {
        console.error('Error reading user from localStorage:', error)
      }

      setSaveStatus('Saving ECG data...')
      const response = await fetch('http://localhost:5000/api/ecg/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heartRate: hr,
          rrInterval: rr,
          cardiacOutput: output,
          rhythm: rhythm,
          riskLevel: risk,
          timestamp: new Date().toISOString(),
          userEmail: userEmail,
          userId: userId,
        }),
      })

      const data = await response.json()
      if (response.ok) {
        setSaveStatus('✅ ECG data saved to MongoDB successfully!')
        console.log('ECG data saved successfully:', data)
        setTimeout(() => setSaveStatus(null), 3000)
      } else {
        setSaveStatus('❌ Failed to save ECG data')
        console.error('Failed to save ECG data:', data.error || 'Unknown error')
        setTimeout(() => setSaveStatus(null), 3000)
      }
    } catch (error) {
      setSaveStatus('❌ Error connecting to server')
      console.error('Error saving ECG data to MongoDB:', error)
      setTimeout(() => setSaveStatus(null), 3000)
    }
  }

  const handleCalculate = () => {
    if (!heartRate || !rrInterval) {
      alert('Please enter all values')
      setStatistics(null)
      return
    }

    const hr = parseInt(heartRate) || parseFloat(heartRate)
    const rr = parseFloat(rrInterval)

    let rhythm = 'Normal Sinus Rhythm'
    let risk = 'Low'

    if (hr < 60) rhythm = 'Bradycardia (Low HR)'
    else if (hr > 100) rhythm = 'Tachycardia (High HR)'

    if (hr > 100) risk = 'High'
    else if (hr >= 80) risk = 'Moderate'

    setRiskLevel(risk)

    const cardiacOutput = ((hr * 70) / 1000).toFixed(2)

    const stats = {
      'Heart Rate (bpm)': hr,
      'RR Interval (ms)': rr,
      'Estimated Cardiac Output': `${cardiacOutput} L/min`,
      'Heart Rhythm': rhythm,
    }

    setStatistics(stats)
    setEcgData({
      heartRate: hr.toString(),
      rrInterval: rr.toString(),
      cardiacOutput: cardiacOutput,
      rhythm: rhythm,
      riskLevel: risk,
    })
    // Save to MongoDB
    saveECGToDB(hr, rr, cardiacOutput, rhythm, risk)
  }

  return (
    <div className="ecg-page-container">
      <div className="ecg-page-content">
        <div className="ecg-page-header">
          <div className="ecg-page-icon">📊</div>
          <h2 className="ecg-page-title">ECG Statistics</h2>
        </div>

        {/* ECG Visual Simulation */}
        <div className="ecg-page-visual-section">
          <p className="ecg-page-subtitle">Live ECG Simulation</p>
          <ECGVisual 
            riskLevel={riskLevel} 
            heartRate={heartRate || 70} 
          />
        </div>

        <div className="ecg-page-card">
          <label className="ecg-page-label">Heart Rate (bpm)</label>
          <input
            type="number"
            className="ecg-page-input"
            placeholder="e.g. 85"
            value={heartRate}
            onChange={(e) => setHeartRate(e.target.value)}
          />

          <label className="ecg-page-label">RR Interval (ms)</label>
          <input
            type="number"
            step="0.01"
            className="ecg-page-input"
            placeholder="e.g. 0.86"
            value={rrInterval}
            onChange={(e) => setRrInterval(e.target.value)}
          />

          <button className="ecg-page-calc-button" onClick={handleCalculate}>
            Show Statistics
          </button>

          {statistics && (
            <div className="ecg-page-stats-box">
              {Object.entries(statistics).map(([key, value]) => (
                <p key={key} className="ecg-page-stat-text">
                  {key}: {value}
                </p>
              ))}
            </div>
          )}

          {saveStatus && (
            <div className="ecg-page-save-status">
              <p className="ecg-page-save-text">{saveStatus}</p>
            </div>
          )}
        </div>

        <button
          className="ecg-page-next-button"
          onClick={() => navigate('/selection', { state: { ecgData } })}
        >
          Proceed to Blood Pressure →
        </button>
      </div>
    </div>
  )
}

export default ECGPage
