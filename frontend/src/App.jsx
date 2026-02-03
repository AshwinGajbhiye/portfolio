import { useState, useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Contributions from './components/Contributions'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Loader from './components/Loader'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false)
    }, 2000)
  }, [])

  if (loading) {
    return <Loader />
  }

  return (
    <Router>
      <div className="min-h-screen bg-dark-bg text-white font-space antialiased selection:bg-orange-500 selection:text-white">
        <Navbar />
        <Hero />
        <About />
        <Contributions />
        <Projects />
        <Achievements />
        <Contact />
        <Footer />
      </div>
    </Router>
  )
}

export default App
