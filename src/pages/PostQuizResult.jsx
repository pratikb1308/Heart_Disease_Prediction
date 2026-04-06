import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./PostQuizResult.css";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import jsPDF from "jspdf";
import "jspdf-autotable";

const PostQuizResult = () => {
  const navigate = useNavigate();

  // Get quiz data from localStorage
  const username = localStorage.getItem("username") || "User";
  const quizRisk = Number(localStorage.getItem("quizRisk")) || 0;

  const [badges, setBadges] = useState([]);
  const [quizHistory, setQuizHistory] = useState([
    { date: "Today", risk: quizRisk }
  ]);

  useEffect(() => {
    const newBadges = [];
    if (quizRisk < 30) newBadges.push("💚 Low Risk Champion");
    if (quizRisk >= 30 && quizRisk < 60) newBadges.push("🟠 Moderate Risk Alert");
    if (quizRisk >= 60) newBadges.push("🔴 High Risk Warning");
    newBadges.push("🏆 Quiz Completed");
    setBadges(newBadges);
  }, [quizRisk]);

  const riskLevel =
    quizRisk < 30 ? "Low Risk" :
    quizRisk < 60 ? "Moderate Risk" :
    "High Risk";

  const riskColor =
    quizRisk < 30 ? "#06d6a0" :
    quizRisk < 60 ? "#fca311" :
    "#ef233c";

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Heart Health Quiz Result", 14, 22);

    doc.setFontSize(12);
    doc.text(`Name: ${username}`, 14, 32);
    doc.text(`Risk: ${quizRisk}% (${riskLevel})`, 14, 40);

    doc.text("Badges Earned:", 14, 50);
    badges.forEach((b, i) => doc.text(`- ${b}`, 14, 58 + i * 8));

    const tableData = quizHistory.map(e => [e.date, `${e.risk}%`]);
    doc.autoTable({ head: [["Date", "Risk %"]], body: tableData, startY: 80 });

    doc.save(`${username}_QuizResult.pdf`);
  };

  return (
    <div className="result-page">
      <h1>💓 Your Heart Health Result</h1>

      <div className="risk-circle" style={{ borderColor: riskColor }}>
        <span style={{ color: riskColor }}>{quizRisk}%</span>
      </div>

      <h2 style={{ color: riskColor }}>{riskLevel}</h2>

      <p className="advice">
        {quizRisk < 30
          ? "Great job! Keep maintaining your healthy lifestyle."
          : quizRisk < 60
          ? "Moderate risk detected. Focus on regular exercise and balanced meals."
          : "High risk! Consult a doctor and monitor your health closely."}
      </p>

      <div className="badges-container">
        {badges.map((b, i) => (
          <div className="badge" key={i}>{b}</div>
        ))}
      </div>

      <div className="trend-chart">
        <h3>Risk Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={quizHistory}>
            <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Line type="monotone" dataKey="risk" stroke={riskColor} strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="buttons">
        <button className="continue-btn" onClick={() => navigate("/dashboard")}>Go To Dashboard</button>
      </div>
    </div>
  );
};

export default PostQuizResult;
