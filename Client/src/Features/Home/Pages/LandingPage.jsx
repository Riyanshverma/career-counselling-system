import React from 'react'
import { HeroSection, ProblemSection, SolutionSection, HowItWorksSection, FeaturesSection, Footer } from '@/Features/Home'

const LandingPage = () => {
  return (
    <div className='bg-white'>
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <FeaturesSection />
        <Footer/>
      </main>
    </div>
  )
}

export default LandingPage