import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Admissions from './pages/Admissions'
import Contact from './pages/Contact'
import Calendar from './pages/Calendar'
import Academics from './pages/Academics'
import History from './pages/History'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-accent-200 selection:text-primary-900 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
