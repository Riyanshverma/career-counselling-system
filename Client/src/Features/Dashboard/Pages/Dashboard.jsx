import React from 'react'
import { DashboardHeader, TestResults } from '..'
import { footerImg } from '@/Assets'

const Dashboard = () => {

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10">
        <div
          className="absolute inset-0 h-full w-full"
          style={{
            backgroundImage: `url(${footerImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed'
          }}
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <DashboardHeader />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 space-y-6">
          <TestResults />
        </main>
      </div>
    </div>
  )
}

export default Dashboard
