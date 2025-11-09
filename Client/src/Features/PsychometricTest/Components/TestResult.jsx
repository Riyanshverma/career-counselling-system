import React, { useState } from 'react'
import { Card } from '@/Components/ui/card'
import { Button } from '@/Components/ui/button'
import { Scatter } from 'react-chartjs-2'
import { traitInfo, getChartData, getChartOptions } from '..'
import { Chart as ChartJS, LinearScale, PointElement, Tooltip, Legend, CategoryScale } from 'chart.js'
import { toast } from 'sonner'

ChartJS.register(LinearScale, PointElement, Tooltip, Legend, CategoryScale)


const TestResult = () => {
  // TODO: Fetch the data from the store...
  const [activeRiasecTrait, setActiveRiasecTrait] = useState('Realistic')
  const [activeBigFiveTrait, setActiveBigFiveTrait] = useState('Extraversion')

  const { riasec, bigfive } = {
    riasec: {
      Artistic: 4.49,
      Conventional: 2.26,
      Enterprising: 1.11,
      Investigative: 2.86,
      Realistic: 3.1,
      Social: 4.9
    },
    bigfive: {
      Agreeableness: 3.86,
      Conscientiousness: 4.79,
      Emotional_Stability: 2.71,
      Extraversion: 1.5,
      Openness: 4.4
    }
  }

  return (
    <div className="space-y-16">
      {/* RIASEC Section */}
      <div className="space-y-4">
        <Card className="bg-white p-2 rounded-3xl border border-black">
          <div className="w-full" style={{ height: 260 }}>
            <Scatter
              data={getChartData(riasec)}
              options={getChartOptions(Object.keys(riasec))}
            />
          </div>
        </Card>
        {/* RIASEC Trait Buttons and Info (same as before) */}
        <div className="flex flex-wrap gap-4 justify-center">
          {Object.keys(riasec).map((trait) => (
            <Button
              key={trait}
              variant='outline'
              className={`${activeRiasecTrait === trait ? 'bg-black text-white hover:bg-black hover:text-white' : 'border-black hover:bg-black hover:text-white'}`}
              onClick={() => setActiveRiasecTrait(trait)}
            >
              {trait}
            </Button>
          ))}
        </div>
        <Card className="bg-white p-4">
          <div className="space-y-4 lora">
            <p className='text-blue-500'>
              <span className="text-black">Description:</span>{' '}
              {traitInfo.riasec[activeRiasecTrait]?.description}
            </p>
            <p className='text-emerald-500'>
              <span className="text-black">High Score:</span>{' '}
              {traitInfo.riasec[activeRiasecTrait]?.high}
            </p>
            <p className='text-yellow-500'>
              <span className="text-black">Mid Score:</span>{' '}
              {traitInfo.riasec[activeRiasecTrait]?.mid}
            </p>
            <p className='text-red-500'>
              <span className="text-black">Low Score:</span>{' '}
              {traitInfo.riasec[activeRiasecTrait]?.low}
            </p>
          </div>
        </Card>
      </div>

      {/* Big Five Section */}
      <div className="space-y-4">
        <Card className="bg-white p-2 rounded-3xl border border-black">
          <div className="w-full" style={{ height: 220 }}>
            <Scatter
              data={getChartData(bigfive)}
              options={getChartOptions(Object.keys(bigfive))}
            />
          </div>
        </Card>
        {/* Big Five Trait Buttons and Info (same as before) */}
        <div className="flex flex-wrap gap-4 justify-center">
          {Object.keys(bigfive).map((trait) => (
            <Button
              key={trait}
              variant='outline'
              className={`${activeBigFiveTrait === trait ? 'bg-black text-white hover:bg-black hover:text-white' : 'border-black hover:bg-black hover:text-white'}`}
              onClick={() => setActiveBigFiveTrait(trait)}
            >
              {trait.replace('_', ' ')}
            </Button>
          ))}
        </div>
        <Card className="bg-white p-4">
          <div className="space-y-4 lora">
            <p className='text-blue-500'>
              <span className="text-black">Description:</span>{' '}
              {traitInfo.bigfive[activeBigFiveTrait]?.description}
            </p>
            <p className='text-emerald-500'>
              <span className="text-black">High Score:</span>{' '}
              {traitInfo.bigfive[activeBigFiveTrait]?.high}
            </p>
            <p className='text-yellow-500'>
              <span className="text-black">Mid Score:</span>{' '}
              {traitInfo.bigfive[activeBigFiveTrait]?.mid}
            </p>
            <p className='text-red-500'>
              <span className="text-black">Low Score:</span>{' '}
              {traitInfo.bigfive[activeBigFiveTrait]?.low}
            </p>
          </div>
        </Card>
      </div>

      {/* Add a button here */}
      <div className="flex justify-center">
        <Button
          type="submit"
          className="bg-white border border-white text-black hover:bg-transparent hover:text-white text-lg"
          size="lg"
          onClick={() => {
          // Add your button action here
          toast.success('Button clicked!')
        }}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}

export default TestResult
