import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardHeader } from '@/Features/Dashboard'
import { Button } from '@/Components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { footerImg } from '@/Assets'
import { TestResult } from '..'

const TestResultPage = () => {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10">
        <div
          className="absolute inset-0 w-full h-full"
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
        <DashboardHeader onTestResultPage={true} />
        <main className="flex-1 max-w-7xl mx-auto w-full py-6 space-y-6">
          <div className="arimo flex flex-wrap items-center justify-between">
            <div>
              <h1 className="arimo-600 text-3xl text-black">
                Your Psychometric Test Results
              </h1>
              <p className="text-emerald-500">
                View your strengths and top career matches.
              </p>
            </div>
            <Button
              variant="outline"
              className="border-black flex items-center gap-2 hover:bg-black hover:text-white text-base"
              onClick={() => navigate('/user/dashboard')}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </div>
          <section className="rounded-3xl">
            <TestResult />
          </section>
        </main>
      </div>
    </div>
  )
}

export default TestResultPage
