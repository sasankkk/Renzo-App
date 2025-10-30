import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="container nav">
      <Link to="/" className="brand">
        <div className="brand-logo">R</div>
        Renzo
      </Link>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/signup">Sign up</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  )
}
