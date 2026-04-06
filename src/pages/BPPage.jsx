import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import BloodPressureSimulation from '../components/BloodPressureSimulation'
import './BPPage.css'

function BPPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const ecgData = location.state?.ecgData || null

  const [systolic, setSystolic] = useState('125')
  const [diastolic, setDiastolic] = useState('85')
  const [pulse, setPulse] = useState('76')
  const [map, setMAP] = useState('99')
  const [bpStats, setBpStats] = useState(null)
  const [saveStatus, setSaveStatus] = useState(null)

  const calculateMAP = () => {
    const sys = parseInt(systolic)
    const dia = parseInt(diastolic)

    if (!isNaN(sys) && !isNaN(dia)) {
      const calculatedMAP = Math.round((sys + 2 * dia) / 3)
      setMAP(calculatedMAP.toString())
    }
  }

  // Save BP data to MongoDB
  const saveBPToDB = async (sys, dia, pul, mapValue, category, riskLevel) => {
    try {

      let userEmail = null
      let userId = null

      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        const user = JSON.parse(storedUser)
        userEmail = user.email
        userId = user._id || user.id
      }

      setSaveStatus('Saving BP data...')

      const response = await fetch('http://localhost:5000/api/bp/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systolic: sys,
          diastolic: dia,
          pulse: pul,
          map: mapValue,
          category,
          riskLevel,
          timestamp: new Date().toISOString(),
          userEmail,
          userId
        })
      })

      const data = await response.json()

      if (response.ok) {
        setSaveStatus('✅ BP data saved to MongoDB successfully!')
        setTimeout(() => setSaveStatus(null), 3000)
      } else {
        setSaveStatus('❌ Failed to save BP data')
        setTimeout(() => setSaveStatus(null), 3000)
      }

    } catch (error) {
      setSaveStatus('❌ Error connecting to server')
      setTimeout(() => setSaveStatus(null), 3000)
    }
  }

  const handleCheckBP = () => {

    const sys = parseInt(systolic)
    const dia = parseInt(diastolic)
    const pul = parseInt(pulse)

    if (isNaN(sys) || isNaN(dia)) {
      alert('Please enter valid BP values')
      return
    }

    calculateMAP()

    let category = 'Normal'
    let riskLevel = 'Low'

    if (sys < 120 && dia < 80) {
      category = 'Normal'
      riskLevel = 'Low'
    }
    else if (sys < 130 && dia < 80) {
      category = 'Elevated'
      riskLevel = 'Low'
    }
    else if (sys < 140 || dia < 90) {
      category = 'Stage 1 Hypertension'
      riskLevel = 'Medium'
    }
    else {
      category = 'Stage 2 Hypertension'
      riskLevel = 'High'
    }

    setBpStats({
      category,
      riskLevel,
      idealBP: '120/80 mmHg',
      pulse: pul || 'N/A',
      map: map || 'N/A'
    })

    // Save locally for Dashboard dynamic risk
    localStorage.setItem(
      "healthData",
      JSON.stringify({
        systolic: sys,
        diastolic: dia,
        heartRate: pul,
        ecg: ecgData || 0
      })
    )

    // Save to MongoDB
    saveBPToDB(sys, dia, pul, map, category, riskLevel)
  }

  return (
    <div className="bp-page-container">
      <div className="bp-page-content">

        <div className="bp-page-header">
          <div className="bp-page-icon">🩺</div>
          <h2 className="bp-page-title">Blood Pressure Monitor</h2>
        </div>

        <div className="bp-page-card">

          <label className="bp-page-label">Systolic (mmHg)</label>
          <input
            type="number"
            className="bp-page-input"
            value={systolic}
            onChange={(e) => {
              setSystolic(e.target.value)
              calculateMAP()
            }}
          />

          <label className="bp-page-label">Diastolic (mmHg)</label>
          <input
            type="number"
            className="bp-page-input"
            value={diastolic}
            onChange={(e) => {
              setDiastolic(e.target.value)
              calculateMAP()
            }}
          />

          <label className="bp-page-label">Pulse (bpm)</label>
          <input
            type="number"
            className="bp-page-input"
            value={pulse}
            onChange={(e) => setPulse(e.target.value)}
          />

          <label className="bp-page-label">Mean Arterial Pressure (MAP)</label>
          <input
            type="number"
            className="bp-page-input"
            value={map}
            readOnly
          />

          <button className="bp-page-button" onClick={handleCheckBP}>
            Check BP
          </button>

        </div>

        {systolic && diastolic && (
          <BloodPressureSimulation
            systolic={parseInt(systolic)}
            diastolic={parseInt(diastolic)}
          />
        )}

        {bpStats && (
          <div className="bp-page-stats-card">
            <h3 className="bp-page-stats-title">BP Statistics</h3>
            <p><strong>Category:</strong> {bpStats.category}</p>
            <p><strong>Risk Level:</strong> {bpStats.riskLevel}</p>
            <p><strong>Ideal BP:</strong> {bpStats.idealBP}</p>
            <p><strong>Pulse:</strong> {bpStats.pulse}</p>
            <p><strong>MAP:</strong> {bpStats.map}</p>
          </div>
        )}

        {saveStatus && (
          <div className="bp-page-save-status">
            <p>{saveStatus}</p>
          </div>
        )}

        <button
          className="bp-page-next-button"
          onClick={() => {

            const bpData = {
              systolic,
              diastolic,
              pulse,
              map
            }

            navigate('/health-summary', {
              state: {
                ecgData,
                bpData
              }
            })

          }}
        >
          Next →
        </button>

      </div>
    </div>
  )
}

export default BPPage