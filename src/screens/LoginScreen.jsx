import React, { useState } from 'react'

export default function LoginScreen({ navigate }) {
  const [form, setForm] = useState({ email: '', password: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleLogin = () => {
    navigate('account', {
      name: form.email ? form.email.split('@')[0] : 'Marry Doe',
      email: form.email || 'marry@gmail.com',
    })
  }

  return (
    <div className="screen login-screen">
      <button className="back-btn" onClick={() => navigate('welcome')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back
      </button>

      <h1 className="screen-title">
        Signin to your<br />PopX account
      </h1>
      <p className="login-subtitle">
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit.
      </p>

      <div className="form-group">
        <span className="form-label">
          Email Address <span className="required">*</span>
        </span>
        <input
          className="form-input"
          type="email"
          name="email"
          placeholder="Enter email address"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-group" style={{ marginBottom: '28px' }}>
        <span className="form-label">
          Password <span className="required">*</span>
        </span>
        <input
          className="form-input"
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
        />
      </div>

      <button className="btn-primary-full" onClick={handleLogin}>
        Login
      </button>
    </div>
  )
}