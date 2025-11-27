import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { TestQuestions, riasecRatingScale, bigFiveRatingScale } from '..'
import { Button } from '@/Components/ui/button'
import { testService } from '@/Services'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { userTestResult, userAddTestResult } from '@/Redux/user.slice'

const TestForm = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const riasecQuestions = useMemo(() => [...TestQuestions.RIASEC].sort(() => Math.random() - 0.5), [TestQuestions.RIASEC])
  const bigFiveQuestions = useMemo(() => [...TestQuestions.BIGFIVE].sort(() => Math.random() - 0.5), [TestQuestions.BIGFIVE])
  const { id } = useSelector(state => state.user.data)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    mode: 'onSubmit',
    defaultValues: { responses: {} }
  })

  const onSubmit = async (data) => {
    try {
      const result = await testService.submitTestResponse(id, data)
      if(!result.success) {
        throw new Error(result.message)
      }
      dispatch(userTestResult(result.data))
      dispatch(userAddTestResult(result.data))
      navigate('/user/test-result')
      toast.success(result.message)
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="lora space-y-6 text-white">
      {/* RIASEC questions */}
      {riasecQuestions.map((question) => {
        const fieldName = `responses.${question.code}`
        const fieldError = errors.responses?.[question.code]
        return (
          <div
            key={question.code}
            className="rounded-2xl bg-black px-4 py-2"
          >
            <div className="flex flex-row gap-3 items-center justify-between">
              <div className="flex flex-col">
                <p className="text-xl">
                  {question.question}
                </p>
                {fieldError && (
                  <p className="text-sm text-red-500">
                    Please select an option.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-4">
                {riasecRatingScale.map((option) => {
                  const inputId = `${question.code}-${option.value}`

                  return (
                    <div key={option.value} className="relative">
                      <input
                        id={inputId}
                        type="radio"
                        value={option.value}
                        className="peer sr-only"
                        {...register(fieldName, { required: false })}
                      />
                      <label
                        htmlFor={inputId}
                        className="flex flex-col items-center justify-center rounded-full border-[1.5px] border-white px-3 py-2 text-xs font-medium hover:bg-white hover:text-black peer-checked:bg-white peer-checked:text-black"
                      >
                        <span className="text-base font-medium">
                          {option.value}
                        </span>
                        <span>{option.label}</span>
                      </label>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )
      })}

      {/* Big Five questions */}
      {bigFiveQuestions.map((question) => {
        const fieldName = `responses.${question.code}`
        const fieldError = errors.responses?.[question.code]
        return (
          <div
            key={question.code}
            className="rounded-2xl bg-black px-4 py-2"
          >
            <div className="flex flex-row gap-3 items-center justify-between">
              <div className="flex flex-col">
                <p className="text-xl">
                  {question.question}
                </p>
                {fieldError && (
                  <p className="text-sm text-red-500">
                    Please select an option.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-4">
                {bigFiveRatingScale.map((option) => {
                  const inputId = `${question.code}-${option.value}`

                  return (
                    <div key={option.value} className="relative">
                      <input
                        id={inputId}
                        type="radio"
                        value={option.value}
                        className="peer sr-only"
                        {...register(fieldName, { required: false })}
                      />
                      <label
                        htmlFor={inputId}
                        className="flex flex-col items-center justify-center rounded-full border-[1.5px] border-white px-3 py-2 text-xs font-medium hover:bg-white hover:text-black peer-checked:bg-white peer-checked:text-black"
                      >
                        <span className="text-base font-medium">
                          {option.value}
                        </span>
                        <span>{option.label}</span>
                      </label>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )
      })}

      <div className="flex justify-center">
        <Button
          type="submit"
          className="bg-white border border-white text-black hover:bg-transparent hover:text-white text-lg"
          disabled={isSubmitting}
          size="lg"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Responses'}
        </Button>
      </div>
    </form>
  )
}

export default TestForm
