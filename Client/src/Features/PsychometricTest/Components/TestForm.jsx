import React, { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { TestQuestions } from '..'
import { Button } from '@/Components/ui/button'

const ratingScale = [
  { value: '1', label: 'Dislike' },
  { value: '2', label: 'Slightly Dislike' },
  { value: '3', label: 'Neutral' },
  { value: '4', label: 'Slightly Enjoy' },
  { value: '5', label: 'Enjoy' }
]

const TestForm = () => {
  const riasecQuestions = useMemo(() => [...TestQuestions.RIASEC].sort(() => Math.random() - 0.5), [TestQuestions.RIASEC])

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    mode: 'onSubmit',
    defaultValues: { responses: {} }
  })

  const onSubmit = (data) => {
    console.log('RIASEC responses:', data.responses)
    // TODO: send responses to API or state manager
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="lora space-y-6 text-white">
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
                {ratingScale.map((option) => {
                  const inputId = `${question.code}-${option.value}`

                  return (
                    <div key={option.value} className="relative">
                      <input
                        id={inputId}
                        type="radio"
                        value={option.value}
                        className="peer sr-only"
                        {...register(fieldName, { required: true })}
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
          // variant="outline"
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
