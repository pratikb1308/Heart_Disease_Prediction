import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'
import './HealthInputPage.css'

function HealthInputPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { ecgData, bpData } = location.state || {}
  
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('Male')
  const [chestPain, setChestPain] = useState('Typical Angina')
  const [bloodPressure, setBloodPressure] = useState('')
  const [cholesterol, setCholesterol] = useState('')
  const [maxHeartRate, setMaxHeartRate] = useState('')
  const [fastingSugar, setFastingSugar] = useState('No')

  // Pre-fill data from ECG and BP if available
  useEffect(() => {
    if (ecgData?.heartRate) {
      setMaxHeartRate(ecgData.heartRate)
    }
    if (bpData?.systolic) {
      setBloodPressure(bpData.systolic)
    }
  }, [ecgData, bpData])

  const genders = ['Male', 'Female']
  const chestPainTypes = [
    'Typical Angina',
    'Atypical Angina',
    'Non-anginal Pain',
    'Asymptomatic',
  ]
  const yesNo = ['No', 'Yes']

  const saveHealthData = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/health/save', {
        age: Number(age),
        gender,
        chestPain,
        bloodPressure: Number(bloodPressure),
        cholesterol: Number(cholesterol),
        maxHeartRate: Number(maxHeartRate),
        fastingSugar,
        userId: user._id, // replace with actual logged-in user ID
      })

      if (response.status === 201) {
        console.log('Health data saved!')
      }
    } catch (error) {
      console.log('Failed to save health data:', error)
    }
  }

  const handlePredict = async () => {
    if (!age || !bloodPressure || !cholesterol || !maxHeartRate) {
      alert('Please fill in all required fields')
      return
    }

    await saveHealthData()
    navigate('/prediction', {
      state: {
        age,
        gender,
        chestPain,
        bloodPressure,
        cholesterol,
        maxHeartRate,
        fastingSugar,
      },
    })
  }

  const renderOptions = (options, selectedValue, setValue) => {
    return options.map((option) => (
      <button
        key={option}
        className={`health-option-button ${
          selectedValue === option ? 'health-option-button-selected' : ''
        }`}
        onClick={() => setValue(option)}
      >
        {option}
      </button>
    ))
  }

  return (
    <div className="health-container">
      <div className="health-card">
        <h2 className="health-title">Enter Your Health Details</h2>

        <label className="health-label">Age</label>
        <input
          type="number"
          className="health-input"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <label className="health-label">Gender</label>
        <div className="health-options-row">
          {renderOptions(genders, gender, setGender)}
        </div>

        <label className="health-label">Chest Pain Type</label>
        <div className="health-options-column">
          {renderOptions(chestPainTypes, chestPain, setChestPain)}
        </div>

        <label className="health-label">Resting Blood Pressure</label>
        <input
          type="number"
          className="health-input"
          value={bloodPressure}
          onChange={(e) => setBloodPressure(e.target.value)}
        />

        <label className="health-label">Cholesterol</label>
        <input
          type="number"
          className="health-input"
          value={cholesterol}
          onChange={(e) => setCholesterol(e.target.value)}
        />

        <label className="health-label">Max Heart Rate</label>
        <input
          type="number"
          className="health-input"
          value={maxHeartRate}
          onChange={(e) => setMaxHeartRate(e.target.value)}
        />

        <label className="health-label">Fasting Blood Sugar &gt; 120 mg/dl</label>
        <div className="health-options-row">
          {renderOptions(yesNo, fastingSugar, setFastingSugar)}
        </div>

        <button className="health-button" onClick={handlePredict}>
          Predict Risk
        </button>
      </div>
    </div>
  )
}

export default HealthInputPage

