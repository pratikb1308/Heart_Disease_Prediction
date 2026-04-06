import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./BloodPressureSelection.css";

function BloodPressureSelection() {
  const navigate = useNavigate();
  const location = useLocation();

  const { ecgData } = location.state || {};

  // WITH MACHINE → BP machine screen
  const handleWithMachine = () => {
    navigate("/bp", {
      state: {
        ecgData,
        bpMode: "machine"
      }
    });
  };

  // WITHOUT MACHINE → BP manual screen
  const handleWithoutMachine = () => {
    navigate("/bpM", {
      state: {
        ecgData,
        bpMode: "manual"
      }
    });
  };

  // OPTIONAL: skip BP → go directly to summary
  const handleSkip = () => {
    navigate("/health-summary", {
      state: {
        ecgData,
        bpData : null
      }
    });
  };

  return (
    <div className="bp-select-container">
      <div className="bp-select-card">
        <h2 className="bp-select-title">Blood Pressure Input</h2>
        <p className="bp-select-subtitle">
          Choose how you want to enter your BP data
        </p>

        <button
          className="bp-select-btn machine"
          onClick={handleWithMachine}
        >
          🩺 With BP Machine
          <span>Enter systolic, diastolic & pulse</span>
        </button>

        <button
          className="bp-select-btn manual"
          onClick={handleWithoutMachine}
        >
          🧠 Without Machine
          <span>Estimate BP using symptoms & lifestyle</span>
        </button>

        <button
          className="bp-select-skip"
          onClick={handleSkip}
        >
          Skip BP & Continue →
        </button>
      </div>
    </div>
  );
}

export default BloodPressureSelection;
