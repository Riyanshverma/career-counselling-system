import React from 'react'
import { useNavigate } from 'react-router-dom'
import { UserDashboardHeader } from '@/Features/Dashboard'
import { TestForm } from '..'
import { Button } from '@/Components/ui/button'
import { ArrowLeft } from 'lucide-react'

const TestPage = () => {
  const navigate = useNavigate()

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <UserDashboardHeader onTestPage={true} />
      <main className="flex-1 max-w-7xl mx-auto w-full py-6 space-y-6">
        <div className="arimo flex flex-wrap items-center justify-between">
          <div>
            <h1 className="arimo-600 text-3xl text-black">
              Take Your Psychometric Test
            </h1>
            <p className="text-red-500">
              Answer honestly to get the most accurate results.
            </p>
          </div>
          <Button
            variant="outline"
            className="flex items-center gap-2 hover:bg-black hover:text-white"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </div>

        <section className="bg-black rounded-3xl p-6">
          <TestForm />
        </section>
      </main>
    </div>
  )
}

export default TestPage
