import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./QuizPage.css";

const questions = [
  {
    question: "What is your age group?",
    options: [
      { text: "Below 30", score: 0 },
      { text: "30 – 45", score: 1 },
      { text: "46 – 60", score: 2 },
      { text: "Above 60", score: 3 }
    ]
  },
  {
    question: "Do you have diabetes?",
    options: [
      { text: "No", score: 0 },
      { text: "Yes", score: 3 }
    ]
  },
  {
    question: "Do you smoke?",
    options: [
      { text: "No", score: 0 },
      { text: "Occasionally", score: 1 },
      { text: "Regularly", score: 2 }
    ]
  },
  {
    question: "Do you feel chest pain?",
    options: [
      { text: "Never", score: 0 },
      { text: "Sometimes", score: 2 },
      { text: "Often", score: 4 }
    ]
  },
  {
    question: "Do you get shortness of breath?",
    options: [
      { text: "No", score: 0 },
      { text: "Yes", score: 2 }
    ]
  },
  {
    question: "How often do you exercise?",
    options: [
      { text: "Daily", score: 0 },
      { text: "2–3 times/week", score: 1 },
      { text: "Rarely", score: 2 }
    ]
  }
];

export default function QuizPage() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (value) => {
    setScore(prev => prev + value);

    if (current < questions.length - 1) {
      setCurrent(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const riskPercent = Math.min(Math.round((score / 15) * 100), 100);

  const riskLevel =
    riskPercent < 30 ? "Low Risk" :
    riskPercent < 60 ? "Moderate Risk" :
    "High Risk";

  const riskColor =
    riskPercent < 30 ? "green" :
    riskPercent < 60 ? "orange" :
    "red";

  return (
    <div className="quiz-bg">
      {!showResult ? (
        <div className="quiz-card">
          <h2>Heart Health Quiz</h2>
          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: `${((current + 1) / questions.length) * 100}%` }}
            ></div>
          </div>

          <h3>{questions[current].question}</h3>

          {questions[current].options.map((opt, i) => (
            <button
              key={i}
              className="quiz-btn"
              onClick={() => handleAnswer(opt.score)}
            >
              {opt.text}
            </button>
          ))}

          <p className="step">
            Question {current + 1} of {questions.length}
          </p>
        </div>
      ) : (
        <div className="result-card">
          <h2>Quiz Result</h2>
          <div className="circle" style={{ borderColor: riskColor }}>
            <span style={{ color: riskColor }}>{riskPercent}%</span>
          </div>
          <h3 style={{ color: riskColor }}>{riskLevel}</h3>

          <p className="result-text">
            Based on your answers, your estimated heart disease risk is{" "}
            <strong>{riskPercent}%</strong>.
          </p>

          <button
            className="continue-btn"
            onClick={() => {
              localStorage.setItem("quizRisk", riskPercent);
              navigate("/QuizResult");
            }}
          >
            Continue to Quiz Result
          </button>
        </div>
      )}
    </div>
  );
}
