import React, { useState } from "react";
import "./BloodPressureManual.css";
import { useNavigate, useLocation } from "react-router-dom";

function BloodPressureManual({ onSubmit }) {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ GET ECG DATA FROM PREVIOUS SCREEN
  const { ecgData } = location.state || {};

  const [doctorTold, setDoctorTold] = useState("no");
  const [onMedication, setOnMedication] = useState(false);

  const [headache, setHeadache] = useState(false);
  const [dizziness, setDizziness] = useState(false);
  const [blurredVision, setBlurredVision] = useState(false);
  const [chestPain, setChestPain] = useState(false);

  const [saltIntake, setSaltIntake] = useState("medium");
  const [stressLevel, setStressLevel] = useState("medium");

  const [physicalActivity, setPhysicalActivity] = useState("moderate");
  const [smoking, setSmoking] = useState(false);
  const [alcohol, setAlcohol] = useState(false);

  const [result, setResult] = useState(null);

  const calculateRisk = () => {
    let score = 0;
    const maxScore = 12;

    if (doctorTold === "yes") score += 3;
    if (onMedication) score += 3;
    if (headache) score += 1;
    if (dizziness) score += 1;
    if (blurredVision) score += 2;
    if (chestPain) score += 3;
    if (saltIntake === "high") score += 2;
    if (stressLevel === "high") score += 2;
    if (physicalActivity === "low") score += 2;
    if (smoking) score += 2;
    if (alcohol) score += 1;

    const percentage = Math.min(
      Math.round((score / maxScore) * 100),
      100
    );

    let level = "Normal";
    let color = "success";

    if (percentage >= 65) {
      level = "High";
      color = "danger";
    } else if (percentage >= 35) {
      level = "Moderate";
      color = "warning";
    }

    return { level, color, percentage };
  };

  const handleCalculate = () => {
    const risk = calculateRisk();
    setResult(risk);

    if (onSubmit) {
      onSubmit({
        inputType: "manual",
        estimatedRisk: risk.level,
        estimatedPercentage: risk.percentage,
      });
    }
  };

  const handleNext = () => {
    if (!result) return;

    navigate("/health-summary", {
      state: {
        ecgData, // ✅ ECG DATA PASSED CORRECTLY
        bpData: {
          inputType: "manual",
          estimatedRisk: result.level,
          estimatedPercentage: result.percentage,
        },
      },
    });
  };

  return (
    <div className="bp-container">
      <div className="bp-card">
        <h3 className="bp-title">Blood Pressure Screening</h3>

        <label className="bp-label">Doctor ever told you BP is high?</label>
        <select className="bp-select" onChange={e => setDoctorTold(e.target.value)}>
          <option value="no">No</option>
          <option value="yes">Yes</option>
          <option value="unknown">Not Sure</option>
        </select>

        <label className="bp-label">On BP medication?</label>
        <button
          className={`bp-toggle ${onMedication ? "active" : ""}`}
          onClick={() => setOnMedication(!onMedication)}
        >
          {onMedication ? "Yes" : "No"}
        </button>

        <label className="bp-label">Symptoms</label>
        <div className="bp-checkbox-group">
          <label><input type="checkbox" onChange={e => setHeadache(e.target.checked)} /> Headache</label>
          <label><input type="checkbox" onChange={e => setDizziness(e.target.checked)} /> Dizziness</label>
          <label><input type="checkbox" onChange={e => setBlurredVision(e.target.checked)} /> Blurred Vision</label>
          <label><input type="checkbox" onChange={e => setChestPain(e.target.checked)} /> Chest Pain</label>
        </div>

        <label className="bp-label">Salt intake</label>
        <select className="bp-select" onChange={e => setSaltIntake(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <label className="bp-label">Stress level</label>
        <select className="bp-select" onChange={e => setStressLevel(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <label className="bp-label">Physical activity</label>
        <select className="bp-select" onChange={e => setPhysicalActivity(e.target.value)}>
          <option value="high">High</option>
          <option value="moderate">Moderate</option>
          <option value="low">Low</option>
        </select>

        <label className="bp-label">Smoking</label>
        <button className={`bp-toggle ${smoking ? "active" : ""}`} onClick={() => setSmoking(!smoking)}>
          {smoking ? "Yes" : "No"}
        </button>

        <label className="bp-label">Alcohol consumption</label>
        <button className={`bp-toggle ${alcohol ? "active" : ""}`} onClick={() => setAlcohol(!alcohol)}>
          {alcohol ? "Yes" : "No"}
        </button>

        <button className="bp-submit" onClick={handleCalculate}>
          Calculate BP Risk
        </button>

        {result && (
          <>
            <div className={`bp-result ${result.color}`}>
              <h4>Estimated Blood Pressure Risk</h4>
              <div className="bp-percentage">{result.percentage}%</div>
              <p>Status: {result.level}</p>
              <small>Based on symptoms & lifestyle (not machine reading)</small>
            </div>

            <button className="bp-next" onClick={handleNext}>
              Next →
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default BloodPressureManual;
