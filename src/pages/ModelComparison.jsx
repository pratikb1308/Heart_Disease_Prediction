import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ModelComparison.css";

function ModelComparison() {
  const navigate = useNavigate();
  const [models, setModels] = useState([]);
  const [bestModel, setBestModel] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setLoading(false);
      return;
    }

    const user = JSON.parse(storedUser);
    const userId = user._id || user.id;

    if (!userId) {
      setLoading(false);
      return;
    }

    fetch(`http://localhost:5000/api/models/compare/${userId}`)
 // ✅ FIXED
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setModels(data.models || []);
          setBestModel(data.bestModel || "");
        }
      })
      .catch((err) => {
        console.error("Model comparison fetch error:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="model-loading">Loading model comparison...</div>;
  }

  return (
    <div className="model-container">
      <div className="model-card">
        <h2 className="model-title">Model Accuracy Comparison</h2>
        <p className="model-subtitle">
          Comparison of machine learning models based on BP, ECG and health parameters.
        </p>

        <div className="model-chart">
          {models.length === 0 && (
            <p className="model-empty">No comparison data available</p>
          )}

          {models.map((model) => (
            <div key={model.name} className="model-bar-wrapper">
              <div
                className="model-bar"
                style={{ height: `${model.accuracy}%` }}
              >
                <span className="model-bar-value">{model.accuracy}%</span>
              </div>
              <span className="model-bar-label">{model.name}</span>
            </div>
          ))}
        </div>

        {bestModel && (
          <div className="model-result">
            ✅ <strong>{bestModel}</strong> performs better and is selected for prediction.
          </div>
        )}

        <button
          className="model-continue"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard →
        </button>
      </div>
    </div>
  );
}

export default ModelComparison;
