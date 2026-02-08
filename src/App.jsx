import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SideNav from './SideNav'
import Home from './Home'
import AboutUs from './AboutUs'
import Terms from './Terms'
import Contact from './Contact'
import Login from './Login'

function App() {
  return (
    <BrowserRouter>
      <SideNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/term" element={<Terms />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
