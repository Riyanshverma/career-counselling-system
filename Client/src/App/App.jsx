import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/Components/ui/sonner'
import { LandingPage } from '@/Features/Home'
import { AuthPage } from '@/Features/Authentication'
import { Dashboard } from '@/Features/Dashboard'
import { TestPage, TestResultPage } from '@/Features/PsychometricTest'
import { JobInterestPage } from '@/Features/JobInterest'
import { RoadMapPage } from '@/Features/RoadMap'

function App() {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          <Route path='/user/*' element={
            <Routes>
              <Route path='login' element={<AuthPage />} />
              <Route path='signup' element={<AuthPage />} />
              <Route path='dashboard' element={<Dashboard />} />
              <Route path='take-test' element={<TestPage />} />
              <Route path='test-result' element={<TestResultPage />} />
              <Route path='job-interest' element={<JobInterestPage />} />
              <Route path='road-map' element={<RoadMapPage />} />
            </Routes>
          } />

        </Routes>
        <Toaster
          position="bottom-right"
          theme="light"
          richColors={true}
        />
    </Router>
  )
}

export default App
