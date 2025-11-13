import React from 'react'
import { useSelector } from 'react-redux'
import { Card } from '@/Components/ui/card'
import { Button } from '@/Components/ui/button'

const JobInterest = () => {
  const job_interest = useSelector(state => state.user.jobInterest)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {job_interest.map((job, index) => (
        <Card key={index} className="bg-white p-3 rounded-2xl border border-black hover:shadow-lg transition-shadow">
          <div>
            <h3 className="arimo text-lg text-black">
              {job.Occupation}
            </h3>
            <div className="flex items-center gap-2">
              <div className="relative h-2 flex-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'linear-gradient(to right, #ef4444 0%, #eab308 50%, #22c55e 100%)',
                    width: `${job.fit_percentage}%`,
                  }}
                />
              </div>
              <span className="arimo text-base text-black text-right">
                {job.fit_percentage.toFixed(1)}%
              </span>
              <div className="flex justify-center">
              <Button variant="outline" className="border-black hover:bg-black hover:text-white">
                View Details
              </Button>
            </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

export default JobInterest
