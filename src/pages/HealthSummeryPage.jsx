import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './HealthSummeryPage.css'

function HealthSummeryPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { ecgData, bpData } = location.state || {}

  /* ---------- ECG STATUS ---------- */
  const getECGStatus = () => {
    if (!ecgData) return { text: 'N/A', color: '#666', icon: '❓' }

    const hr = parseInt(ecgData.heartRate) || 0
    if (hr >= 60 && hr <= 100)
      return { text: 'Normal', color: '#22c55e', icon: '✅' }
    if (hr < 60)
      return { text: 'Bradycardia', color: '#f59e0b', icon: '⚠️' }
    return { text: 'Tachycardia', color: '#ef4444', icon: '🚨' }
  }

  /* ---------- BP STATUS (MACHINE) ---------- */
  const getBPStatusMachine = (sys, dia) => {
    if (sys < 120 && dia < 80)
      return { text: 'Normal', color: '#22c55e', icon: '✅' }
    if (sys < 130 && dia < 80)
      return { text: 'Slightly Elevated', color: '#facc15', icon: '⚠️' }
    if (sys < 140 || dia < 90)
      return { text: 'Stage 1 Hypertension', color: '#f97316', icon: '⚠️' }
    return { text: 'Stage 2 Hypertension', color: '#ef4444', icon: '🚨' }
  }

  const ecgStatus = getECGStatus()

  return (
    <div className="health-summary-container">
      <h2 className="health-summary-title">Health Summary</h2>

      {/* ---------- ECG ---------- */}
      <div className="health-summary-card">
        <h3 className="health-summary-card-title">ECG Summary</h3>
        {ecgData ? (
          <>
            <p>Heart Rate: {ecgData.heartRate} BPM</p>
            <p>RR Interval: {ecgData.rrInterval} ms</p>
            <p style={{ color: ecgStatus.color }}>
              Status: {ecgStatus.text} {ecgStatus.icon}
            </p>
          </>
        ) : (
          <p>No ECG data available</p>
        )}
      </div>

      {/* ---------- BLOOD PRESSURE ---------- */}
      <div className="health-summary-card">
        <h3 className="health-summary-card-title">Blood Pressure</h3>

        {!bpData && <p>No BP data available</p>}

        {/* ✅ WITH MACHINE */}
        {/* ✅ WITH MACHINE */}
{bpData && (
  <>
    <p>Systolic: {bpData.systolic} mmHg</p>
    <p>Diastolic: {bpData.diastolic} mmHg</p>

    {bpData.pulse && <p>Pulse: {bpData.pulse} BPM</p>}
    {bpData.map && <p>MAP: {bpData.map} mmHg</p>}

    {(() => {
      const status = getBPStatusMachine(
        parseInt(bpData.systolic),
        parseInt(bpData.diastolic)
      )
      return (
        <p style={{ color: status.color }}>
          Status: {status.text} {status.icon}
        </p>
      )
    })()}
  </>
)}

        {/* ✅ WITHOUT MACHINE */}
        {bpData?.inputType === 'manual' && (
          <>
            <p>
              Estimated BP Risk:{' '}
              <strong>{bpData.estimatedPercentage}%</strong>
            </p>
            <p>
              Risk Level:{' '}
              <strong>{bpData.estimatedRisk}</strong>
            </p>
            <small>
              *Estimated using symptoms & lifestyle (no BP machine)
            </small>
          </>
        )}
      </div>

      <button
        className="health-summary-proceed-button"
        onClick={() =>
          navigate('/health-input', { state: { ecgData, bpData } })
        }
      >
        Proceed to Full Assessment
      </button>
    </div>
  )
}

export default HealthSummeryPage
