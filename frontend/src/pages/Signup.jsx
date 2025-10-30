import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function Signup(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [name,setName] = useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    const r = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({email,password,name})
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
        <h2 style={{color:'#fff'}}>Create your Renzo profile</h2>
        <p className="muted">Join other creators and get discovered by recruiters.</p>
      </div>
      <div className="form-card">
        <h3>Sign up</h3>
        <form onSubmit={submit}>
          <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn" style={{width:'100%',marginTop:8}}>Sign up</button>
        </form>
      </div>
    </div>
  )
}
