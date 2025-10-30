import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="root">
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/signup" element={<Signup/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/profile/:id" element={<Profile/>} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  )
}
