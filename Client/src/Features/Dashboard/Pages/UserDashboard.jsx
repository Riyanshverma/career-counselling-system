import React, { useState, useEffect } from 'react'
import { UserDashboardHeader, UserHome, UserTestResults } from '..'
import { footerImg } from '@/Assets'
import { useLocation } from 'react-router-dom'

const UserDashboard = () => {
  const location = useLocation()
  const [activeTab, setActiveTab] = useState('home')

  useEffect(() => {
    if (location.state?.tab) {
      setActiveTab(location.state.tab)
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <UserHome />
      case 'test-results':
        return <UserTestResults />
      default:
        return <UserHome />
    }
  }
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${footerImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
        }}
      />
      <div className="relative z-10 min-h-screen flex flex-col">
        <UserDashboardHeader activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 space-y-6">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}

export default UserDashboard
