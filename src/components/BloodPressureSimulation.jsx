import React, { useEffect, useRef, useState } from 'react'
import './BloodPressureSimulation.css'

export default function BloodPressureSimulation({ systolic, diastolic }) {
  const [scale, setScale] = useState(1)
  const animationRef = useRef(null)

  const getStatus = () => {
    if (systolic < 120 && diastolic < 80)
      return { color: '#22c55e', label: 'Normal Pressure' }
    if (systolic < 130)
      return { color: '#facc15', label: 'Elevated Pressure' }
    if (systolic < 140 || diastolic < 90)
      return { color: '#f97316', label: 'Stage 1 Hypertension' }
    return { color: '#ef4444', label: 'Stage 2 Hypertension' }
  }

  useEffect(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }

    const duration = 1600 // 800ms up + 800ms down
    const startTime = Date.now()

    const animate = () => {
      const elapsed = (Date.now() - startTime) % duration
      const progress = elapsed / duration
      
      if (progress < 0.5) {
        // Scale up from 1 to 1.2
        setScale(1 + (0.2 * (progress * 2)))
      } else {
        // Scale down from 1.2 to 1
        setScale(1.2 - (0.2 * ((progress - 0.5) * 2)))
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  const status = getStatus()

  return (
    <div className="bp-simulation-container">
      <h3 className="bp-simulation-title">Blood Flow Simulation</h3>

      <div
        className="bp-simulation-artery"
        style={{
          backgroundColor: status.color,
          transform: `scale(${scale})`,
        }}
      />

      <p className="bp-simulation-text" style={{ color: status.color }}>
        {systolic}/{diastolic} mmHg
      </p>

      <p className="bp-simulation-status" style={{ color: status.color }}>
        {status.label}
      </p>
    </div>
  )
}

