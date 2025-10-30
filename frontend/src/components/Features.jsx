import React from 'react'

const items = [
  {title:'AI Career Mentor', body:'Personalized growth suggestions based on performance analytics.'},
  {title:'Events & Challenges', body:'Weekly competitions and brand-sponsored showcases.'},
  {title:'Secure Payments', body:'Gig payment protection & transparent earnings dashboard.'},
  {title:'Trust & Safety', body:'Deepfake detection, reporting and parental controls.'}
]

export default function Features(){
  return (
    <section className="container page">
      <h2 style={{color:'#fff'}}>What Renzo Offers</h2>
      <div className="features">
        {items.map((it, idx)=> (
          <div key={idx} className="feature">
            <h3>{it.title}</h3>
            <p className="muted">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
