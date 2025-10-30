const express = require('express')
const bodyParser = require('body-parser')

const app = express()
app.use(bodyParser.json())

app.get('/health', (req, res) => res.json({status: 'ok', service: 'ai-stub'}))

// Simple verify endpoint: echoes input and returns a fake result
app.post('/verify', (req, res) => {
  const { video_url, metadata } = req.body || {}
  // simple deterministic stub: if video_url contains "valid" we return verified true
  const verified = typeof video_url === 'string' && video_url.includes('valid')
  const confidence = verified ? 0.92 : 0.12
  res.json({ verified, confidence, reasons: verified ? ['matches-authentic-signature'] : ['low-confidence', 'stub'] , input: {video_url, metadata}})
})

const PORT = process.env.PORT || 8000
app.listen(PORT, () => console.log(`AI stub listening on ${PORT}`))
