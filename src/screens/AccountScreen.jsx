import React from 'react'
import img from '../../image.png'

export default function AccountScreen({ navigate, userData }) {
  const name = userData?.name || 'Marry Doe'
  const email = userData?.email || 'Marry@Gmail.Com'

  const displayName = name.charAt(0).toUpperCase() + name.slice(1)
  // const initials = name.charAt(0).toUpperCase()

  return (
    <div className="screen account-screen">
      <div className="account-header">
        <p className="account-title">Account Settings</p>
      </div>

      <div className="account-divider" />

      <div className="profile-row">
        <div className="avatar-wrapper">
          <img className="avatar-placeholder" src={img} alt="" />
          <div className="camera-btn" title="Change photo">
            <svg className="camera-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 3H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="12" cy="13" r="4" stroke="white" strokeWidth="2" fill="none" />
            </svg>
          </div>
        </div>

        <div className="profile-info">
          <p className="profile-name">{displayName}</p>
          <p className="profile-email">{email}</p>
        </div>
      </div>

      <p className="account-bio">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>

      <div className="account-divider-bottom" />

      <div style={{ padding: '24px 24px 10px', marginTop: 'auto' }}>
        <div className="account-divider-bottom" />
        {/* <button
          className="back-btn"
          onClick={() => navigate('welcome')}
          style={{ padding: '0' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back to Home
        </button> */}
      </div>
    </div>
  )
}
