import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/Components/ui/sonner'
import { LandingPage } from '@/Features/Home'
import { UserAuthPage } from '@/Features/Authentication'
import { UserDashboard } from '@/Features/Dashboard'

function App() {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          <Route path='/user/*' element={
            <Routes>
              <Route path='login' element={<UserAuthPage />} />
              <Route path='signup' element={<UserAuthPage />} />
              <Route path='dashboard' element={<UserDashboard />} />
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
