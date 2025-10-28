import React from 'react'
import { UserDashboardHeader } from '..'
import { footerImg } from '@/Assets'

const UserDashboard = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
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
      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <UserDashboardHeader />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
          {/* ...dashboard content... */}
        </main>
      </div>
    </div>
  )
}

export default UserDashboard
