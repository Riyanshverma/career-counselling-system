import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from '@/Components/ui/sonner'
import { LandingPage } from '@/Features/Home'
import { AuthPage } from '@/Features/Authentication'
import { Dashboard } from '@/Features/Dashboard'
import { TestPage, TestResultPage } from '@/Features/PsychometricTest'
import { JobInterestPage } from '@/Features/JobInterest'
import { RoadMapPage } from '@/Features/RoadMap'
import { useSelector } from 'react-redux'

function App() {
  const { authenticated } = useSelector(state => state.user)
  return (
    <Router>
        <Routes>
          <Route
            path="/"
            element={authenticated ? <Navigate to="/user/dashboard" replace /> : <LandingPage />}
          />

          <Route path='/user/*' element={
            <Routes>
              <Route path='login' element={<AuthPage />} />
              <Route path='signup' element={<AuthPage />} />
              <Route path='dashboard' element={authenticated ? <Dashboard /> : <Navigate to="/user/login" replace />} />
              <Route path='take-test' element={authenticated ? <TestPage /> : <Navigate to="/user/login" replace />} />
              <Route path='test-result' element={authenticated ? <TestResultPage /> : <Navigate to="/user/login" replace />} />
              <Route path='job-interest' element={authenticated ? <JobInterestPage /> : <Navigate to="/user/login" replace />} />
              <Route path='road-map' element={authenticated ? <RoadMapPage /> : <Navigate to="/user/login" replace />} />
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
