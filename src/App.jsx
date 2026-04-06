import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import FirstPage from './pages/FirstPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import WelcomePage from './pages/WelcomePage'
import QuizPage from './pages/QuizPage' 
import QuizResult from './pages/PostQuizResult'
import ECGPage from './pages/ECGPage'
import BloodPressureSelection from './pages/BloodPressureSelection'
import BPPage from './pages/BPPage'
import BloodPressureManual from './pages/BloodPressureManual'
import HealthInputPage from './pages/HealthInputPage'
import PredictionPage from './pages/PredictionPage'
import AdvicePage from './pages/AdvicePage'
import ModelComparison from './pages/ModelComparison'
import HistoryPage from './pages/HistoryPage'
import ProfilePage from './pages/ProfilePage'
import SettingPage from './pages/SettingPage'
import EmergencyPage from './pages/EmergencyPage'
import HealthSummeryPage from './pages/HealthSummeryPage'
import HeartForm from './components/HeartForm'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FirstPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/quiz" element={<QuizPage />} />    
        <Route path="/QuizResult" element={<QuizResult />} />
        <Route path="/ecg" element={<ECGPage />} />
        <Route path="/selection" element={<BloodPressureSelection />} />
        <Route path="/bp" element={<BPPage />} />
        <Route path="/bpM" element={<BloodPressureManual />} />
        <Route path="/health-input" element={<HealthInputPage />} />
        <Route path="/prediction" element={<PredictionPage />} />

        <Route path="/advice" element={<AdvicePage />} />
        <Route path="/compare" element={<ModelComparison />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingPage />} />
        <Route path="/emergency" element={<EmergencyPage />} />
        <Route path="/health-summary" element={<HealthSummeryPage />} />
        <Route path="/heart-form" element={<HeartForm />} />
      </Routes>
    </Router>
  )
}

export default App
