import React from 'react'

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <strong style={{color:'#fff'}}>Renzo</strong>
            <div className="muted">Turning Passion into Profession</div>
          </div>
          <div className="muted">© {new Date().getFullYear()} Renzo — All rights reserved</div>
        </div>
      </div>
    </footer>
  )
}
