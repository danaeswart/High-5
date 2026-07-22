import { useState } from 'react'
import DashboardPage from './pages/DashboardPage'
import RumbleScreenPage from './pages/RumbleScreenPage'

function App() {
  const [activeScreen, setActiveScreen] = useState('dashboard')

  if (activeScreen === 'rumble') {
    return <RumbleScreenPage onBackToDashboard={() => setActiveScreen('dashboard')} />
  }

  return <DashboardPage onForceRumble={() => setActiveScreen('rumble')} />
}

export default App