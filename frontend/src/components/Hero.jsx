import React from 'react'
import { Link } from 'react-router-dom'

export default function Hero(){
  return (
    <section className="container hero">
      <div className="hero-left">
        <h1>Turn your creative passion into a profession</h1>
        <p>Renzo helps dancers, musicians and performers build verified portfolios, find collaborators, and get discovered by industry recruiters.</p>
        <div className="cta-row">
          <Link to="/signup" className="btn">Get started — it's free</Link>
          <Link to="/login" className="btn alt">Sign in</Link>
        </div>
        <div className="features" style={{marginTop:18}}>
          <div className="feature">
            <h3>Verified Profiles</h3>
            <p className="muted">AI authenticity checks and trust badges.</p>
          </div>
          <div className="feature">
            <h3>Collaborate</h3>
            <p className="muted">Find bands, crews and production partners.</p>
          </div>
          <div className="feature">
            <h3>Get Hired</h3>
            <p className="muted">Recruiter tools and booking flows.</p>
          </div>
        </div>
      </div>
      <div className="hero-right">
        <div className="card">
          <h3 style={{marginTop:0}}>Creator Spotlight</h3>
          <p className="muted">Showcase your best performance — verified and ready for recruiters.</p>
        </div>
      </div>
    </section>
  )
}
