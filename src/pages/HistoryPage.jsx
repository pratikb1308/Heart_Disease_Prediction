import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './HistoryPage.css'

function HistoryPage() {
  const navigate = useNavigate()
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch('http://localhost:5000/api/predict/history', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch prediction history')
      }

      const data = await response.json()
      // Handle both array and object with history array
      const historyData = Array.isArray(data) ? data : data.history || data.data || []
      setHistory(historyData)
    } catch (err) {
      console.error('Error fetching history:', err)
      setError(err.message || 'Failed to load prediction history')
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (riskLevel) => {
    if (!riskLevel) return '#94a3b8'
    const risk = riskLevel.toLowerCase()
    if (risk.includes('high')) return '#ef4444'
    if (risk.includes('medium') || risk.includes('moderate')) return '#f97316'
    if (risk.includes('low') || risk.includes('normal')) return '#22c55e'
    return '#94a3b8'
  }

  const getRiskIcon = (riskLevel) => {
    if (!riskLevel) return '❓'
    const risk = riskLevel.toLowerCase()
    if (risk.includes('high')) return '🚨'
    if (risk.includes('medium') || risk.includes('moderate')) return '⚠️'
    if (risk.includes('low') || risk.includes('normal')) return '✅'
    return '❓'
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch (error) {
      return dateString
    }
  }

  return (
    <div className="history-container">
      <div className="history-content">
        <div className="history-header">
          <h2 className="history-title">📊 Prediction History</h2>
          <button className="history-refresh-button" onClick={fetchHistory}>
            🔄 Refresh
          </button>
        </div>

        {loading && (
          <div className="history-loading">
            <div className="history-spinner"></div>
            <p>Loading prediction history...</p>
          </div>
        )}

        {error && (
          <div className="history-error">
            <p>❌ {error}</p>
            <button className="history-retry-button" onClick={fetchHistory}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && history.length === 0 && (
          <div className="history-empty">
            <div className="history-empty-icon">📋</div>
            <p className="history-empty-text">No prediction history available yet.</p>
            <p className="history-empty-subtext">
              Start making predictions to see your history here.
            </p>
            <button
              className="history-start-button"
              onClick={() => navigate('/welcome')}
            >
              Start Health Check
            </button>
          </div>
        )}

        {!loading && !error && history.length > 0 && (
          <div className="history-list">
            {history.map((item, index) => (
              <div key={item._id || item.id || index} className="history-card">
                <div className="history-card-header">
                  <div className="history-card-date">
                    <span className="history-date-icon">📅</span>
                    {formatDate(item.timestamp || item.date || item.createdAt)}
                  </div>
                  <div
                    className="history-card-risk"
                    style={{ color: getRiskColor(item.riskLevel || item.risk) }}
                  >
                    <span className="history-risk-icon">
                      {getRiskIcon(item.riskLevel || item.risk)}
                    </span>
                    {item.riskLevel || item.risk || 'Unknown'}
                  </div>
                </div>

                <div className="history-card-body">
                  {item.probability && (
                    <div className="history-stat">
                      <span className="history-stat-label">Probability:</span>
                      <span className="history-stat-value">
                        {typeof item.probability === 'number'
                          ? item.probability.toFixed(1)
                          : item.probability}
                        %
                      </span>
                    </div>
                  )}

                  {item.age && (
                    <div className="history-stat">
                      <span className="history-stat-label">Age:</span>
                      <span className="history-stat-value">{item.age}</span>
                    </div>
                  )}

                  {item.gender && (
                    <div className="history-stat">
                      <span className="history-stat-label">Gender:</span>
                      <span className="history-stat-value">{item.gender}</span>
                    </div>
                  )}

                  {item.bloodPressure && (
                    <div className="history-stat">
                      <span className="history-stat-label">Blood Pressure:</span>
                      <span className="history-stat-value">
                        {item.bloodPressure} mmHg
                      </span>
                    </div>
                  )}

                  {item.cholesterol && (
                    <div className="history-stat">
                      <span className="history-stat-label">Cholesterol:</span>
                      <span className="history-stat-value">
                        {item.cholesterol} mg/dL
                      </span>
                    </div>
                  )}

                  {item.maxHeartRate && (
                    <div className="history-stat">
                      <span className="history-stat-label">Max Heart Rate:</span>
                      <span className="history-stat-value">
                        {item.maxHeartRate} bpm
                      </span>
                    </div>
                  )}
                </div>

                {item.chestPain && (
                  <div className="history-card-footer">
                    <span className="history-footer-label">Chest Pain:</span>
                    <span className="history-footer-value">{item.chestPain}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        <button className="history-back-button" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
      </div>
    </div>
  )
}

export default HistoryPage
