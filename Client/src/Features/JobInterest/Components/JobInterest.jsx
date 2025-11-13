import React from 'react'
import { useSelector } from 'react-redux'

const JobInterest = () => {
  const job_interest = useSelector(state => state.user.jobInterest)
  return (
    <div>
      Yoda
    </div>
  )
}

export default JobInterest
