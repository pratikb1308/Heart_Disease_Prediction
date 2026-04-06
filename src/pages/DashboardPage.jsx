import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import "./DashboardPage.css";

function DashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = location.state?.user || { name: "Pratik" };

  const [guidance, setGuidance] = useState("");

  const [healthData, setHealthData] = useState({
    systolic: 120,
    diastolic: 80,
    heartRate: 72,
    ecg: 0
  });

  const [riskData, setRiskData] = useState({
    score: 12,
    level: "Low"
  });

  const tips = [
    "Monitor BP & heart rate regularly",
    "Drink enough water daily",
    "Exercise at least 30 minutes",
    "Sleep 7–8 hours"
  ];

  // Risk Calculation
  const calculateRisk = (systolic, diastolic, ecg) => {

    let score = 0;

    if (systolic > 140) score += 40;
    if (diastolic > 90) score += 30;
    if (ecg > 1) score += 30;

    if (score > 100) score = 100;

    let level = "Low";

    if (score >= 61) level = "High";
    else if (score >= 31) level = "Medium";
    else level = "Low";

    return { score, level };
  };

  useEffect(() => {

    setGuidance(tips[Math.floor(Math.random() * tips.length)]);

    // Load BP data saved from health check
    const saved = JSON.parse(localStorage.getItem("healthData"));

    if (saved) {

      setHealthData(saved);

      const result = calculateRisk(
        saved.systolic,
        saved.diastolic,
        saved.ecg
      );

      setRiskData(result);
    }

  }, []);

  const getColor = () => {
    if (riskData.level === "Low") return "#22c55e";
    if (riskData.level === "Medium") return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="dashboard-container">
      
      <div className="dashboard-watermark"></div>
      {/* HEADER */}
      <div className="dashboard-header">
        <div>
          <h2>Welcome 👋</h2>
          <h1>{user.name}</h1>
          <p>Your heart health, powered by AI</p>
        </div>
        <img src="/heart-main.png" alt="Heart" />
      </div>

      {/* HEALTH STATS */}
      <div className="stats-grid">

        <div className="stat-card">
          <img src="/heart-rate.png" alt="Heart Rate" />
          <h3>Heart Rate</h3>
          <p>{healthData.heartRate} bpm</p>
        </div>

        <div className="stat-card">
          <img src="/bp.png" alt="Blood Pressure" />
          <h3>Blood Pressure</h3>
          <p>{healthData.systolic} / {healthData.diastolic}</p>
        </div>

        <div className="stat-card">
          <img src="/wellness.png" alt="Wellness" />
          <h3>Wellness</h3>
          <p>{riskData.level}</p>
        </div>

      </div>

      {/* GUIDANCE */}
      <div className="guidance-card">
        <h3>💡 Daily Health Guidance</h3>
        <p>{guidance}</p>
      </div>

      <div className="main-row">

        {/* LEFT SIDE */}
        <div className="left-actions">
          <h3 className="section-title">Quick Actions</h3>

          <div className="action-grid">
            <button onClick={() => navigate("/profile")}>👤 Profile</button>
            <button onClick={() => navigate("/welcome")}>🩺 Health Check</button>
            <button onClick={() => navigate("/quiz")}>🧠 Quiz</button>
            <button onClick={() => navigate("/history")}>📊 History</button>
            <button onClick={() => navigate("/emergency")}>🚨 Emergency</button>
            <button onClick={() => navigate("/settings")}>⚙️ Settings</button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="risk-card">

          <div className="risk-left">
            <h3>❤️ AI Risk Prediction</h3>
            <hr />

            <div className="risk-level">
              Risk Level:
              <span
                className="risk-badge"
                style={{ backgroundColor: getColor() }}
              >
                {riskData.level}
              </span>
            </div>

            <p>
              Probability: <strong>{riskData.score}%</strong>
            </p>

            <hr />

            <ul>
              <li>✔ Maintain healthy diet</li>
              <li>✔ Regular exercise</li>
              <li>✔ Monitor BP weekly</li>
            </ul>
          </div>

          <div className="risk-chart">
            <CircularProgressbar
              value={riskData.score}
              text={`${riskData.score}%`}
              styles={buildStyles({
                pathColor: getColor(),
                textColor: "#1e293b",
                trailColor: "#e5e7eb"
              })}
            />
          </div>

        </div>

      </div>
    </div>
  );
}

export default DashboardPage;