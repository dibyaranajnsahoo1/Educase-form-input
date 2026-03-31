import React from 'react'

export default function WelcomeScreen({ navigate }) {
  return (
    <div className="screen welcome-screen">
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome to PopX</h1>
        <p className="welcome-subtitle">
          Lorem ipsum dolor sit amet,<br /> consectetur adipisicing elit.
        </p>
        <button
          className="btn-primary"
          onClick={() => navigate('register')}
        >
          Create Account
        </button>
        <button
          className="btn-secondary"
          onClick={() => navigate('login')}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  )
}
