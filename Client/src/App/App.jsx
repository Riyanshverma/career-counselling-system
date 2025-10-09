import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/Components/ui/sonner'
import { LandingPage } from '@/Features/Home'

function App() {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          {/* <Route path='/user/*' element={
            <Routes>
              <Route path='log-in' element={""} />
            </Routes>
          } /> */}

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
