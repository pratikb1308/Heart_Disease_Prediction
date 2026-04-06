import React, { useState } from "react";
import "./PredictionPage.css";

function PredictionPage() {
  const [form, setForm] = useState({
    age: "",
    systolic: "",
    diastolic: "",
    heartRate: "",
    cholesterol: ""
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePredict = async () => {
    const response = await fetch("http://localhost:5000/api/predict/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await response.json();
    setResult(data);
  };

  return (
    <div className="predict-container">
      <h2>❤️ Heart Disease Prediction (Logistic Regression)</h2>

      <div className="predict-card">
        <input name="age" placeholder="Age" onChange={handleChange} />
        <input name="systolic" placeholder="Systolic BP" onChange={handleChange} />
        <input name="diastolic" placeholder="Diastolic BP" onChange={handleChange} />
        <input name="heartRate" placeholder="Heart Rate" onChange={handleChange} />
        <input name="cholesterol" placeholder="Cholesterol" onChange={handleChange} />

        <button onClick={handlePredict}>Predict Risk</button>
      </div>

      {result && (
        <div className={`result-box ${result.risk.toLowerCase()}`}>
          <p><strong>Probability:</strong> {result.probability}%</p>
          <p><strong>Prediction:</strong> {result.prediction === 1 ? "Heart Disease Risk" : "No Risk"}</p>
          <p><strong>Risk Level:</strong> {result.risk}</p>
        </div>
      )}
    </div>
  );
}

export default PredictionPage;
