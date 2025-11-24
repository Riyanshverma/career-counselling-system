import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Card } from '@/Components/ui/card'
import { Button } from '@/Components/ui/button'
import { toast } from 'sonner'
import { testService } from '@/Services'
import { Progress } from '@/Components/ui/progress'
import RoadMapModal from './RoadMapModal'

const JobInterest = () => {
  const job_interest = useSelector(state => state.user.jobInterest)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [roadMapData, setRoadMapData] = useState(null)

  const handleGetRoadMap = async (interest) => {
    try {
      const result = await testService.interestRoadMap(interest)
      if(!result.success) {
        throw new Error(result.message)
      }
      setRoadMapData(result.data)
      setIsModalOpen(true)
      toast.success(result.message)
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {job_interest.map((job, index) => (
          <Card key={index} className="bg-black p-3 rounded-2xl border border-black hover:shadow-lg transition-shadow">
            <div>
              <h3 className="arimo text-lg text-white">
                {job.Occupation}
              </h3>
              <div className="flex items-center gap-2">
                <Progress
                  value={job.fit_percentage}
                  className="flex-1 h-[6px] [&>div]:bg-blue-500"
                />
                <span className="arimo text-base text-white text-right">
                  {job.fit_percentage.toFixed(1)}%
                </span>
                <div className="flex justify-center">
                  <Button variant="outline" className="hover:bg-black hover:text-white" onClick={() => handleGetRoadMap(job.Occupation)}>
                    Get Road Map
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <RoadMapModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={roadMapData}
      />
    </>
  )
}

export default JobInterest