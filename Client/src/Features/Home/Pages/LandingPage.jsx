import React from 'react'
import { HeroSection, ProblemSection, SolutionSection, HowItWorksSection } from '@/Features/Home'

const LandingPage = () => {
  return (
    <div className='bg-white'>
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
      </main>
    </div>
  )
}

export default LandingPage