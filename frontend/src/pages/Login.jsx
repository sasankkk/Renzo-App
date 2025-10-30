import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    const r = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({email,password})
    })
    const data = await r.json()
    if (data.token) {
      localStorage.setItem('token', data.token)
      nav(`/profile/${data.user.id}`)
    } else {
      alert(data.error || 'error')
    }
  }

  return (
    <div className="page container" style={{display:'flex',gap:24,alignItems:'flex-start'}}>
      <div style={{flex:1}}>
        <h2 style={{color:'#fff'}}>Welcome back</h2>
        <p className="muted">Sign in to manage your profile and uploads.</p>
      </div>
      <div className="form-card">
        <h3>Login</h3>
        <form onSubmit={submit}>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn" style={{width:'100%',marginTop:8}}>Login</button>
        </form>
      </div>
    </div>
  )
}
