import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import './App.css'

function getSavedUnit() {
  const savedUnit = window.localStorage.getItem('weather-unit')
  return savedUnit === 'fahrenheit' ? 'fahrenheit' : 'celsius'
}

function App() {
  const [unit, setUnit] = useState(getSavedUnit)

  function handleUnitChange(nextUnit) {
    window.localStorage.setItem('weather-unit', nextUnit)
    setUnit(nextUnit)
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar unit={unit} onUnitChange={handleUnitChange} />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home unit={unit} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <span>Weather, wherever you are.</span>
          <span>Live data by Open-Meteo</span>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
