import React from 'react'
import { HeroSection, ProblemSection, SolutionSection } from '@/Features/Home'

const LandingPage = () => {
  return (
    <div className='bg-white'>
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
      </main>
    </div>
  )
}

export default LandingPage