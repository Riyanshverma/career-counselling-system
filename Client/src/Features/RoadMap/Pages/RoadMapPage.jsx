import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { DashboardHeader } from '@/Features/Dashboard'
import { Button } from '@/Components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { RoadMap } from '..'

const RoadMapPage = () => {
  const navigate = useNavigate()
  const { state: data } = useLocation()
  return (
    <div className="relative min-h-screen">
      <div className="relative z-10 min-h-screen flex flex-col">
        <DashboardHeader onRoadMapPage={true} />
        <main className="flex-1 max-w-7xl mx-auto w-full py-6 space-y-6">
          <div className="arimo flex flex-wrap items-center justify-between">
            <div>
              <h1 className="arimo-600 text-3xl text-black">
                Roadmap
              </h1>
              <p className="text-orange-500">
                Follow these steps, skills, and milestones to progress toward a successful career.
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
            <RoadMap data={data}/>
          </section>
        </main>
      </div>
    </div>
  )
}

export default RoadMapPage
