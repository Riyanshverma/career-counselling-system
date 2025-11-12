import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { testService } from '@/Services'

const JobInterest = () => {
  const { riasec, bigfive } = useSelector(state => state.user.testResult)

  const fetchJobInterests = async () => {
    try {
      const result = await testService.jobInterests(riasec, bigfive)
      console.log(result)
    } catch (error) {
      console.error(error)
    }
  }
  fetchJobInterests()

  return (
    <div>
      Yoda
    </div>
  )
}

export default JobInterest
