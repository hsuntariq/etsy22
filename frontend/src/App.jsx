import React from 'react'
import './globals.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import AdminHome from './pages/admin/AdminHome'
const App = () => {
  return (
    <>
      <Router>

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/admin-dashboard' element={<AdminHome />} />
        </Routes>
      </Router>
    </>
  )
}

export default App