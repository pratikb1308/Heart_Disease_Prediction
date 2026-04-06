import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './LoginPage.css'

function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: '',
    password: '',
    passwordVisible: false,
  })

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value })
  }

  const togglePasswordVisibility = () => {
    setForm({ ...form, passwordVisible: !form.passwordVisible })
  }

  const handleSignIn = async () => {
    const { email, password } = form

    if (!email || !password) {
      alert('Email and Password are required')
      return
    }

    try {
      const response = await axios.post(
        'http://localhost:5000/api/user/login',
        {
          email: email.trim().toLowerCase(),
          password,
        },
        { timeout: 5000 }
      )

      alert('Login Successful!')
      // Store user info in localStorage for persistence
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user))
      }
      navigate('/dashboard', { state: { user: response.data.user } })
    } catch (error) {
      if (error.response) {
        alert(error.response.data.error || 'Login failed')
      } else {
        alert('Network Error: Cannot connect to server')
      }
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login</h2>

        <label className="login-label">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          className="login-input"
          value={form.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />

        <label className="login-label">Password</label>
        <input
          type={form.passwordVisible ? 'text' : 'password'}
          placeholder="Enter your password"
          className="login-input"
          value={form.password}
          onChange={(e) => handleChange('password', e.target.value)}
        />

        <div className="login-checkbox-container">
          <input
            type="checkbox"
            id="showPassword"
            checked={form.passwordVisible}
            onChange={togglePasswordVisibility}
            className="login-checkbox"
          />
          <label htmlFor="showPassword" className="login-checkbox-text">
            Show Password
          </label>
        </div>

        <button className="login-button" onClick={handleSignIn}>
          SIGN IN
        </button>

        <p className="login-signup-text">
          Don't have an account?{' '}
          <span
            className="login-signup-link"
            onClick={() => navigate('/signup')}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  )
}

export default LoginPage

