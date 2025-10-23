import React from 'react'
import { HeroSection, ProblemSection, SolutionSection, HowItWorksSection, FeaturesSection } from '@/Features/Home'

const LandingPage = () => {
  return (
    <div className='bg-white'>
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <FeaturesSection />
      </main>
    </div>
  )
}

export default LandingPage