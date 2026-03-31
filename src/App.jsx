import React, { useState } from 'react'
import WelcomeScreen from './screens/WelcomeScreen'
import RegisterScreen from './screens/RegisterScreen'
import LoginScreen from './screens/LoginScreen'
import AccountScreen from './screens/AccountScreen'

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome')
  const [userData, setUserData] = useState(null)

  const navigate = (screen, data) => {
    if (data) setUserData(data)
    setCurrentScreen(screen)
  }

  return (
    <div className="phone-shell">
      {currentScreen === 'welcome' && (
        <WelcomeScreen navigate={navigate} />
      )}
      {currentScreen === 'register' && (
        <RegisterScreen navigate={navigate} />
      )}
      {currentScreen === 'login' && (
        <LoginScreen navigate={navigate} />
      )}
      {currentScreen === 'account' && (
        <AccountScreen navigate={navigate} userData={userData} />
      )}
    </div>
  )
}
