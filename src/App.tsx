import './App.css'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import RateGamePage from './pages/RateGamePage'
import EditRatePage from './pages/EditRatePage'

function App() {

  return (
    <div className="min-h-screen bg-background">
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/rate" element={<RateGamePage />}/>
        <Route path="/edit/:id" element={<EditRatePage />}/>
      </Routes>
    </div>
  )
}

export default App
