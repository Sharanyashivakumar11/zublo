import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import IntroPage from './components/IntroPage'
import HomePage from './components/HomePage'
import ExplorePage from './components/ExplorePage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<IntroPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App

