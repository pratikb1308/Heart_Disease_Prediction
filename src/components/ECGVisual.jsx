import React, { useEffect, useRef, useState } from 'react'
import './ECGVisual.css'

export default function ECGVisual({ riskLevel = 'Low', heartRate = 70 }) {
  const [translateX, setTranslateX] = useState(0)
  const animationRef = useRef(null)

  const getColor = () => {
    // High risk = Red, Medium risk = Orange, Normal/Low = Green
    if (riskLevel === 'High') return '#ef4444' // Red
    if (riskLevel === 'Moderate' || riskLevel === 'Medium') return '#f97316' // Orange
    if (riskLevel === 'Low' || riskLevel === 'Normal') return '#22c55e' // Green
    return '#22c55e' // Default to green
  }

  const getSpeed = () => {
    const bpm = parseInt(heartRate) || 70
    return 60000 / bpm
  }

  useEffect(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }

    const duration = getSpeed() * 10
    const startTime = Date.now()
    const startX = 0
    const endX = -900

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = (elapsed % duration) / duration
      const currentX = startX + (endX - startX) * progress
      setTranslateX(currentX)

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [heartRate, riskLevel])

  return (
    <div className="ecg-visual-container">
      <div
        className="ecg-visual-animated"
        style={{ transform: `translateX(${translateX}px)` }}
      >
        <svg width="1800" height="120" viewBox="0 0 900 120">
          <path
            d="M0 60 L60 60 L70 50 L80 60 L100 60 L110 20 L130 100 L140 60 L180 60 L200 50 L220 60 L260 60 L300 60 L310 50 L320 60 L340 60 L350 20 L370 100 L380 60 L420 60 L450 50 L470 60 L520 60 L550 60 L560 50 L570 60 L590 60 L600 20 L620 100 L630 60 L670 60"
            stroke={getColor()}
            strokeWidth="3"
            fill="none"
          />
        </svg>
      </div>
    </div>
  )
}

