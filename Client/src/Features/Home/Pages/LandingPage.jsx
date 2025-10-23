import React from 'react'
import { HeroSection, ProblemSection, SolutionSection, HowItWorksSection, FeaturesSection, Footer, Header } from '@/Features/Home'

const LandingPage = () => {
  return (
    <div className="w-full">
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <FeaturesSection />
      <Footer />
    </div>
  )
}

export default LandingPage