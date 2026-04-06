import React, { useState } from 'react'
import './HeartForm.css'

function HeartForm() {
  const [form, setForm] = useState({
    age: '',
    sex: false, // false = Female, true = Male
    cp: '', // chest pain type (0-3)
    trestbps: '',
    chol: '',
    fbs: false, // fasting blood sugar > 120 mg/dl
    restecg: '', // resting ECG (0-2)
    thalach: '',
    exang: false, // exercise induced angina
    oldpeak: '',
    slope: '', // slope of peak exercise ST segment (0-2)
    ca: '', // number of major vessels (0-3)
    thal: '', // thalassemia (1-3)
  })

  const [result, setResult] = useState('')

  const handleChange = (name, value) => setForm({ ...form, [name]: value })

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          sex: form.sex ? 1 : 0,
          fbs: form.fbs ? 1 : 0,
          exang: form.exang ? 1 : 0,
          cp: parseInt(form.cp),
          restecg: parseInt(form.restecg),
          slope: parseInt(form.slope),
          ca: parseInt(form.ca),
          thal: parseInt(form.thal),
          age: parseInt(form.age),
          trestbps: parseInt(form.trestbps),
          chol: parseInt(form.chol),
          thalach: parseInt(form.thalach),
          oldpeak: parseFloat(form.oldpeak),
        }),
      })

      const data = await response.json()
      setResult(
        data.error
          ? `Error: ${data.error}`
          : `Prediction: ${data.prediction}, Probability: ${data.probability.toFixed(2)}`
      )
    } catch (err) {
      setResult('Server error: ' + err.message)
    }
  }

  return (
    <div className="heart-form-container">
      <h2 className="heart-form-title">Heart Prediction Form</h2>

      <label>Age:</label>
      <input
        type="number"
        value={form.age}
        onChange={(e) => handleChange('age', e.target.value)}
        className="heart-form-input"
      />

      <div className="heart-form-switch-row">
        <label>Sex (Male/Female):</label>
        <input
          type="checkbox"
          checked={form.sex}
          onChange={(e) => handleChange('sex', e.target.checked)}
        />
      </div>

      <label>Chest Pain Type (0-3):</label>
      <input
        type="number"
        value={form.cp}
        onChange={(e) => handleChange('cp', e.target.value)}
        className="heart-form-input"
      />

      <label>Resting Blood Pressure:</label>
      <input
        type="number"
        value={form.trestbps}
        onChange={(e) => handleChange('trestbps', e.target.value)}
        className="heart-form-input"
      />

      <label>Cholesterol:</label>
      <input
        type="number"
        value={form.chol}
        onChange={(e) => handleChange('chol', e.target.value)}
        className="heart-form-input"
      />

      <div className="heart-form-switch-row">
        <label>Fasting Blood Sugar &gt;120 mg/dl:</label>
        <input
          type="checkbox"
          checked={form.fbs}
          onChange={(e) => handleChange('fbs', e.target.checked)}
        />
      </div>

      <label>Resting ECG (0-2):</label>
      <input
        type="number"
        value={form.restecg}
        onChange={(e) => handleChange('restecg', e.target.value)}
        className="heart-form-input"
      />

      <label>Maximum Heart Rate Achieved:</label>
      <input
        type="number"
        value={form.thalach}
        onChange={(e) => handleChange('thalach', e.target.value)}
        className="heart-form-input"
      />

      <div className="heart-form-switch-row">
        <label>Exercise Induced Angina:</label>
        <input
          type="checkbox"
          checked={form.exang}
          onChange={(e) => handleChange('exang', e.target.checked)}
        />
      </div>

      <label>Oldpeak:</label>
      <input
        type="number"
        step="0.1"
        value={form.oldpeak}
        onChange={(e) => handleChange('oldpeak', e.target.value)}
        className="heart-form-input"
      />

      <label>Slope (0-2):</label>
      <input
        type="number"
        value={form.slope}
        onChange={(e) => handleChange('slope', e.target.value)}
        className="heart-form-input"
      />

      <label>Major Vessels (0-3):</label>
      <input
        type="number"
        value={form.ca}
        onChange={(e) => handleChange('ca', e.target.value)}
        className="heart-form-input"
      />

      <label>Thalassemia (1-3):</label>
      <input
        type="number"
        value={form.thal}
        onChange={(e) => handleChange('thal', e.target.value)}
        className="heart-form-input"
      />

      <button className="heart-form-btn" onClick={handleSubmit}>
        Predict
      </button>

      {result && <p className="heart-form-result">{result}</p>}
    </div>
  )
}

export default HeartForm

