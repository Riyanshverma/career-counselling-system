import React from 'react'
import { UserDashboardHeader } from '@/Features/Dashboard'
import { TestForm } from '..'

const TestPage = () => {
  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <UserDashboardHeader onTestsPage={true} />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        <TestForm />
      </main>
    </div>
  )
}

export default TestPage
