import React, { useMemo } from 'react'
import { TestQuestions } from '..'

const TestForm = () => {
  const riasecQuestions = useMemo(() => TestQuestions.RIASEC, [])
  console.log(riasecQuestions)

  return (
    <div>
      {/* You can now use riasecQuestions here */}
    </div>
  )
}

export default TestForm
