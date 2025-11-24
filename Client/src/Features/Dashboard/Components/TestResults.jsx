import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../../../Components/ui/card'
import { Button } from '../../../Components/ui/button'
import { Badge } from '../../../Components/ui/badge'
import { Progress } from '../../../Components/ui/progress'
import { userTestResult } from '@/Redux/user.slice'
import { getScoreColor } from '..'

const TestResults = () => {
  const { test_results } = useSelector(state => state.user.data)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleViewResult = (result) => {
    dispatch(userTestResult(result))
    navigate('/user/test-result')
  }

  return (
    test_results.length === 0 ? (
      <div className="container mx-auto arimo">
        <h1 className="arimo-600 text-3xl text-black">No Test Taken</h1>
        <p className="text-lime-500 mb-6">
          You haven't completed any psychometric tests yet.
        </p>
        <Button onClick={() => navigate('/user/take-test')} className="px-8 py-6 text-xl text-white hover:bg-white hover:text-black border border-black">
          Take Test Now
        </Button>
      </div>
    ) : (
      <div className="container mx-auto arimo space-y-6">
        <div>
          <h1 className="arimo-600 text-3xl text-black">Test Results</h1>
          <p className="text-amber-500">
            View your psychometric test results and personality assessments
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {test_results.map((result, index) => (
            <Card key={index} className="flex flex-col bg-black text-white">
              <CardHeader>
                <CardTitle className="flex items-center justify-between font-normal">
                  Test {index+1}
                  <Badge className="hover:bg-white border border-white hover:text-black">Completed</Badge>
                </CardTitle>
              </CardHeader>

              <CardContent className="flex-1 space-y-4">
                {/* RIASEC Scores */}
                <div>
                  <h3 className="mb-3 text-base">RIASEC Interests</h3>
                  <div className="space-y-2">
                    {Object.entries(result.riasec).slice(0, 3).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between">
                          <span className="text-sm ">{key}</span>
                          <div className="flex items-center gap-2">
                            <Progress
                              value={(value / 5) * 100}
                              className={`w-[60px] h-[4px] ${getScoreColor(value)}`}
                            />
                            <span className="text-sm w-8 text-right">
                              {value.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Big Five Scores */}
                <div>
                  <h3 className="mb-3 text-base">Big Five Traits</h3>
                  <div className="space-y-2">
                    {Object.entries(result.bigfive).slice(0, 3).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between">
                          <span className="text-sm">{key.replace('_', ' ')}</span>
                          <div className="flex items-center gap-2">
                            <Progress
                              value={(value / 5) * 100}
                              className={`w-[60px] h-[4px] ${getScoreColor(value)}`}
                            />
                            <span className="text-sm w-8 text-right">
                              {value.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <Button 
                  onClick={() => handleViewResult(result)} 
                  className="w-full border border-white hover:bg-white hover:text-black"
                >
                  View Full Result
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    )
  )
}

export default TestResults
