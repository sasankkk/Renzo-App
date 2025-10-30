import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'

export default function Profile(){
  const {id} = useParams()
  const [user,setUser] = useState(null)
  const [file,setFile] = useState(null)
  const [uploading,setUploading] = useState(false)
  const [verifyResult,setVerifyResult] = useState(null)

  useEffect(()=>{
    async function load(){
      const r = await fetch(`/api/profiles/${id}`)
      const j = await r.json()
      setUser(j)
    }
    load()
  },[id])

  if(!user) return <div>Loading...</div>
  return (
    <div className="page card">
      <h2>{user.name || user.email}</h2>
      <p>Roles: {(user.roles || []).join(', ')}</p>
      <p>Verified: {user.verified ? 'Yes' : 'No'}</p>
      <hr />
      <h3>Upload performance</h3>
      <p className="muted">Upload a short video to verify originality and get career insights.</p>
      <input type="file" accept="video/*" onChange={e=>setFile(e.target.files[0])} />
      <div style={{marginTop:8}}>
        <button className="btn" disabled={!file || uploading} onClick={async ()=>{
          if(!file) return;
          setUploading(true);
          setVerifyResult(null);
          const form = new FormData();
          form.append('file', file);
          const token = localStorage.getItem('token');
          try{
            const r = await fetch('/api/uploads', {method: 'POST', body: form, headers: token ? {Authorization: `Bearer ${token}`} : {}})
            const j = await r.json();
            if (r.ok) {
              setVerifyResult(j.verify || null);
            } else {
              setVerifyResult({error: j.error || 'upload_failed'});
            }
          } catch (err){
            setVerifyResult({error: err.message});
          } finally { setUploading(false) }
        }}>{uploading ? 'Uploading...' : 'Upload & Verify'}</button>
      </div>
      {verifyResult && (
        <div className="card" style={{marginTop:12}}>
          {verifyResult.error ? (
            <div className="muted">Error: {verifyResult.error}</div>
          ) : (
            <div>
              <div>Verified: {verifyResult.verified ? 'Yes' : 'No'}</div>
              <div>Confidence: {verifyResult.confidence}</div>
              <div>Reasons: {(verifyResult.reasons||[]).join(', ')}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
