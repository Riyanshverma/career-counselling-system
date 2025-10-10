import React from 'react'
import { HeroSection, ProblemSection } from '@/Features/Home'

const LandingPage = () => {
  return (
    <div className='bg-white'>
      <main>
        <HeroSection />
        <ProblemSection />
      </main>
    </div>
  )
}

export default LandingPage
