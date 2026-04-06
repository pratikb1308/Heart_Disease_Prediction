// Settings.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import "./SettingPage.css";

export default function Settings({  }) {
  const navigate = useNavigate();
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    JSON.parse(localStorage.getItem("notificationsEnabled")) ?? true
  );
  const [aboutModalVisible, setAboutModalVisible] = useState(false);
  const [profileModalVisible, setProfileModalVisible] = useState(false);

  const [userName, setUserName] = useState(localStorage.getItem("userName") || "");
  const [userEmail, setUserEmail] = useState(localStorage.getItem("userEmail") || "");

  // Toggle notifications and save in localStorage
  const toggleNotifications = (value) => {
    setNotificationsEnabled(value);
    localStorage.setItem("notificationsEnabled", JSON.stringify(value));
    alert(`Notifications ${value ? "enabled" : "disabled"}`);
  };

  // Reset health history
  const resetHistory = () => {
    if (window.confirm("Are you sure you want to delete all your health records?")) {
      localStorage.removeItem("healthHistory");
      alert("All records deleted!");
    }
  };

  // Logout
  const logout = () => {
    if (window.confirm("Do you want to logout?")) {
      navigate("/login");
    }
  };

  // Save profile changes
  const saveProfileChanges = () => {
    if (!userName || !userEmail) {
      alert("Please enter both name and email");
      return;
    }
    localStorage.setItem("userName", userName);
    localStorage.setItem("userEmail", userEmail);
    alert("Profile updated successfully!");
    setProfileModalVisible(false);
  };

  return (
    <div className="settings-container">
      <h1 className="settings-header">⚙️ Settings</h1>

      {/* Profile */}
      <div className="settings-card" onClick={() => setProfileModalVisible(true)}>
        👤 Edit Profile
      </div>

      {/* Notifications */}
      <div className="settings-card row">
        🔔 Notifications
        <input
          type="checkbox"
          checked={notificationsEnabled}
          onChange={(e) => toggleNotifications(e.target.checked)}
        />
      </div>

      {/* Reset History */}
      <div className="settings-card" onClick={resetHistory}>
        🗑️ Reset Health History
      </div>

      {/* About App */}
      <div className="settings-card" onClick={() => setAboutModalVisible(true)}>
        ℹ️ About App
      </div>

      {/* Logout */}
      <div className="settings-card logout-card" onClick={logout}>
        🚪 Logout
      </div>

      {/* About Modal */}
      {aboutModalVisible && (
        <div className="modal-background" onClick={() => setAboutModalVisible(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-header">ℹ️ Health Tracker App</h2>
            <div className="modal-card"><strong>📦 Version:</strong> 1.0.0</div>
            <div className="modal-card"><strong>👨‍💻 Developer:</strong> Pratik Bhandari</div>
            <div className="modal-card"><strong>✉️ Contact:</strong> pratikb1398@gmail.com</div>
            <div className="modal-card">
              <strong>🩺 Description:</strong> Health Tracker App monitors heart rate, BP, ECG and provides guidance.
            </div>
            <div className="modal-card">
              <strong>🎯 Purpose:</strong> Empower users to track cardiovascular health and take preventive actions.
            </div>
            <button className="close-button" onClick={() => setAboutModalVisible(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {profileModalVisible && (
        <div className="modal-background" onClick={() => setProfileModalVisible(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-header">👤 Edit Profile</h2>
            <input
              className="profile-input"
              type="text"
              placeholder="Name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
            <input
              className="profile-input"
              type="email"
              placeholder="Email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
            />
            <button className="submit-button" onClick={saveProfileChanges}>Save Changes</button>
            <button className="close-button" onClick={() => setProfileModalVisible(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
