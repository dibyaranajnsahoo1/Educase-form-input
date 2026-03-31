import React, { useState } from 'react'

export default function RegisterScreen({ navigate }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = () => {
    navigate('account', {
      name: form.fullName || 'Marry Doe',
      email: form.email || 'marry@gmail.com',
    })
  }

  return (
    <div className="screen register-screen">
      <button className="back-btn" onClick={() => navigate('welcome')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back
      </button>

      <h1 className="screen-title">
        Create your<br />PopX account
      </h1>

      <div className="form-group">
        <span className="form-label">
          Full Name <span className="required">*</span>
        </span>
        <input
          className="form-input"
          type="text"
          name="fullName"
          placeholder="Enter full name"
          value={form.fullName}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <span className="form-label">
          Phone Number <span className="required">*</span>
        </span>
        <input
          className="form-input"
          type="tel"
          name="phone"
          placeholder="Enter phone number"
          value={form.phone}
          onChange={handleChange}
        />
      </div>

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

      <div className="form-group">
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

      <div className="form-group">
        <span className="form-label">Company Name</span>
        <input
          className="form-input"
          type="text"
          name="company"
          placeholder="Enter company name"
          value={form.company}
          onChange={handleChange}
        />
      </div>

      <div className="agency-row">
        <span className="agency-label">
          Are you an Agency? <span className="required">*</span>
        </span>
        <div className="radio-group">
          <label className="radio-option">
            <input
              type="radio"
              name="isAgency"
              value="yes"
              checked={form.isAgency === 'yes'}
              onChange={handleChange}
            />
            <span>Yes</span>
          </label>
          <label className="radio-option">
            <input
              type="radio"
              name="isAgency"
              value="no"
              checked={form.isAgency === 'no'}
              onChange={handleChange}
            />
            <span>No</span>
          </label>
        </div>
      </div>

      <button className="btn-primary-full" id='btn-primary-fullid' onClick={handleSubmit}>
        Create Account
      </button>
    </div>
  )
}