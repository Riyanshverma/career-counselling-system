import React from 'react'
import { AIChatInput } from '@/Components/ui/ai-chat-input'

const UserHome = () => {
  return (
    <section className="relative flex flex-col w-full items-center justify-start">
      <div className="w-full mx-auto">
        <div className="text-center">
          <h1 className="lora text-5xl text-black mt-24">
            Start a conversation to discover your ideal career path.
          </h1>
        </div>
      </div>
      <div className="fixed left-1/2 -translate-x-1/2 w-full z-20 -mt-20">
        <div>
          <AIChatInput />
        </div>
      </div>
    </section>
  )
}

export default UserHome


