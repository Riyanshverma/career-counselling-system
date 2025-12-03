import React from 'react'
import { JobInterest } from '..'
import { useNavigate } from 'react-router-dom'
import { DashboardHeader } from '@/Features/Dashboard'
import { Button } from '@/Components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { footerImg } from '@/Assets'
import { AIChatInput } from '@/Components/ui/ai-chat-input'

const JobInterestPage = () => {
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
        <DashboardHeader onJobInterestPage={true} />
        <main className="flex-1 max-w-7xl mx-auto w-full py-6 space-y-6">
          <div className="arimo flex flex-wrap items-center justify-between">
            <div>
              <h1 className="arimo-600 text-3xl text-black">
                Discover Your Best-Fit Careers
              </h1>
              <p className="text-blue-500">
                Explore career options tailored to your psychometric profile.
              </p>
            </div>
            <Button
              variant="outline"
              className="border-black flex items-center gap-2 hover:bg-black hover:text-white text-base"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </div>
          <section className="rounded-3xl">
            <JobInterest />
          </section>
          <section>
            <AIChatInput />
          </section>
        </main>
      </div>
    </div>
  )
}

export default JobInterestPage
