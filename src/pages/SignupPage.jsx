import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './SignupPage.css'

function SignupPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    passwordVisible: false,
  })

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value })
  }

  const togglePasswordVisibility = () => {
    setForm({ ...form, passwordVisible: !form.passwordVisible })
  }

  const handleSignUp = async () => {
    const { name, email, password, confirmPassword } = form

    if (!name || !email || !password || !confirmPassword) {
      alert('All fields are required')
      return
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match')
      return
    }

    try {
      const response = await axios.post('http://localhost:5000/api/user/signup', {
        name,
        email: email.trim().toLowerCase(),
        password,
      })

      alert('Sign Up Successful!')
      navigate('/login')
    } catch (error) {
      if (error.response) {
        alert(error.response.data.error || 'Sign up failed')
      } else {
        alert('Network Error: Cannot connect to server')
      }
    }
  }

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2 className="signup-title">Sign Up</h2>

        <label className="signup-label">Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          className="signup-input"
          value={form.name}
          onChange={(e) => handleChange('name', e.target.value)}
        />

        <label className="signup-label">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          className="signup-input"
          value={form.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />

        <label className="signup-label">Password</label>
        <input
          type={form.passwordVisible ? 'text' : 'password'}
          placeholder="Enter your password"
          className="signup-input"
          value={form.password}
          onChange={(e) => handleChange('password', e.target.value)}
        />

        <label className="signup-label">Confirm Password</label>
        <input
          type={form.passwordVisible ? 'text' : 'password'}
          placeholder="Confirm your password"
          className="signup-input"
          value={form.confirmPassword}
          onChange={(e) => handleChange('confirmPassword', e.target.value)}
        />

        <div className="signup-checkbox-container">
          <input
            type="checkbox"
            id="showPassword"
            checked={form.passwordVisible}
            onChange={togglePasswordVisibility}
            className="signup-checkbox"
          />
          <label htmlFor="showPassword" className="signup-checkbox-text">
            Show Password
          </label>
        </div>

        <button className="signup-button" onClick={handleSignUp}>
          SIGN UP
        </button>

        <p className="signup-login-text">
          Already have an account?{' '}
          <span
            className="signup-login-link"
            onClick={() => navigate('/login')}
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  )
}

export default SignupPage

