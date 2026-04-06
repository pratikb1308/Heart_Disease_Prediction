import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './PredictionPage.css'

function PredictionPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const {
    age,
    gender,
    chestPain,
    bloodPressure,
    cholesterol,
    maxHeartRate,
    fastingSugar,
  } = location.state || {}

  // ---------- LOGISTIC REGRESSION RISK CALCULATION ----------
  const calculateRisk = () => {
    if (!age || !bloodPressure || !cholesterol || !maxHeartRate) {
      return {
        probability: '0.0',
        risk: 'Invalid Data',
      }
    }

    const genderVal = gender === 'Male' ? 1 : 0
    const chestPainVal =
      chestPain === 'Typical Angina'
        ? 0
        : chestPain === 'Atypical Angina'
        ? 1
        : chestPain === 'Non-anginal Pain'
        ? 2
        : 3

    const fastingSugarVal = fastingSugar === 'Yes' ? 1 : 0

    // Logistic Regression Coefficients
    const coef = {
      age: 0.03,
      gender: 0.5,
      chestPain: 0.7,
      bloodPressure: 0.02,
      cholesterol: 0.01,
      maxHeartRate: -0.02,
      fastingSugar: 0.6,
      intercept: -5,
    }

    // Calculate z (linear combination)
    const z =
      coef.intercept +
      coef.age * Number(age) +
      coef.gender * genderVal +
      coef.chestPain * chestPainVal +
      coef.bloodPressure * Number(bloodPressure) +
      coef.cholesterol * Number(cholesterol) +
      coef.maxHeartRate * Number(maxHeartRate) +
      coef.fastingSugar * fastingSugarVal

    // Apply sigmoid function: P = 1 / (1 + e^(-z))
    const probability = 1 / (1 + Math.exp(-z))

    let risk = ''
    if (probability < 0.3) risk = 'Low Risk ✅'
    else if (probability < 0.7) risk = 'Medium Risk ⚠️'
    else risk = 'High Risk 🚨'

    return {
      probability: (probability * 100).toFixed(1),
      risk,
    }
  }

  const result = calculateRisk()

  const riskColor = result.risk.includes('Low')
    ? '#2ecc71'
    : result.risk.includes('Medium')
    ? '#f39c12'
    : '#e74c3c'

  return (
    <div className="prediction-container">
      <div className="prediction-card">
        <h2 className="prediction-heading">💓 Prediction Result</h2>

        <div
          className="prediction-result-box"
          style={{ borderColor: riskColor }}
        >
          <p className="prediction-risk-text" style={{ color: riskColor }}>
            {result.risk}
          </p>
          <p className="prediction-probability-text">
            Probability: {result.probability}%
          </p>
        </div>

        <div className="prediction-details-box">
          <p className="prediction-detail">Age: {age}</p>
          <p className="prediction-detail">Gender: {gender}</p>
          <p className="prediction-detail">Chest Pain: {chestPain}</p>
          <p className="prediction-detail">BP: {bloodPressure} mmHg</p>
          <p className="prediction-detail">Cholesterol: {cholesterol} mg/dL</p>
          <p className="prediction-detail">Max Heart Rate: {maxHeartRate} bpm</p>
          <p className="prediction-detail">Fasting Sugar: {fastingSugar}</p>
        </div>

        <button
          className="prediction-advice-button"
          onClick={() =>
            navigate('/advice', {
              state: {
                riskLevel: result.risk.includes('Low')
                  ? 'Low'
                  : result.risk.includes('Medium')
                  ? 'Moderate'
                  : 'High',
              },
            })
          }
        >
          📋 View Advice
        </button>

        <button
          className="prediction-back-button"
          onClick={() => navigate('/health-input')}
        >
          🔁 Predict Again
        </button>
      </div>
    </div>
  )
}

export default PredictionPage

