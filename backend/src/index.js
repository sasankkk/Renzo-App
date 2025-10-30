require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const User = require('./models/user');

const app = express();
app.use(cors());
app.use(express.json());

// serve uploaded files
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, {recursive: true});
app.use('/uploads', express.static(uploadsDir));

// multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir)
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${Math.random().toString(36).slice(2,8)}${ext}`;
    cb(null, name)
  }
});
const upload = multer({storage});

// Simple health
app.get('/health', (req, res) => res.json({status: 'ok'}));

// Connect MongoDB (use in-memory server when no MONGO_URI)
async function connectMongo(){
  try{
    let uri = process.env.MONGO_URI;
    if (!uri) {
      console.log('No MONGO_URI provided — starting in-memory mongo for dev');
      const {MongoMemoryServer} = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      uri = mongod.getUri();
    }
    await mongoose.connect(uri, {useNewUrlParser: true, useUnifiedTopology: true});
    console.log('Mongo connected')
  } catch(err){
    console.error('Mongo connection error', err.message);
  }
}
connectMongo();

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const {email, password, name, roles = ['creator']} = req.body;
    if (!email || !password) return res.status(400).json({error: 'email and password required'});
    let user = await User.findOne({email});
    if (user) return res.status(400).json({error: 'user exists'});
    const hashed = await bcrypt.hash(password, 10);
    user = new User({email, password: hashed, name, roles});
    await user.save();
    const token = jwt.sign({id: user._id, email: user.email}, process.env.JWT_SECRET || 'dev-secret', {expiresIn: '30d'});
    res.json({token, user: {id: user._id, email: user.email, name: user.name}});
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'server_error'});
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const {email, password} = req.body;
    if (!email || !password) return res.status(400).json({error: 'email and password required'});
    const user = await User.findOne({email});
    if (!user) return res.status(400).json({error: 'invalid_credentials'});
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({error: 'invalid_credentials'});
    const token = jwt.sign({id: user._id, email: user.email}, process.env.JWT_SECRET || 'dev-secret', {expiresIn: '30d'});
    res.json({token, user: {id: user._id, email: user.email, name: user.name}});
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'server_error'});
  }
});

// Middleware to require auth
function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({error: 'no_auth'});
  const parts = auth.split(' ');
  if (parts.length !== 2) return res.status(401).json({error: 'bad_auth'});
  const token = parts[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({error: 'invalid_token'});
  }
}

// Profiles
app.get('/api/profiles/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id).select('-password');
    if (!user) return res.status(404).json({error: 'not_found'});
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'server_error'});
  }
});

// Upload handler: saves file, calls AI verify, and returns verification result
app.post('/api/uploads', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({error: 'no_file'});
    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    // call AI verify
    const aiUrl = process.env.AI_URL || 'http://localhost:8000';
    try {
      const r = await axios.post(`${aiUrl}/verify`, {video_url: fileUrl, metadata: {uploader: req.user.id}}, {timeout:10000});
      return res.json({success: true, url: fileUrl, verify: r.data});
    } catch (err) {
      console.error('ai verify error', err.message);
      return res.status(502).json({success: false, url: fileUrl, verify: null, error: 'ai-unavailable'});
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'server_error'});
  }
});

// Verification proxy to AI microservice
app.post('/api/verify', authMiddleware, async (req, res) => {
  const logDir = path.join(__dirname, '..', 'logs');
  if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, {recursive: true});
  const logPath = path.join(logDir, 'verify.log');
  const aiUrl = process.env.AI_URL || 'http://localhost:8000';
  const entry = {at: new Date().toISOString(), aiUrl, body: req.body};
  try {
    fs.appendFileSync(logPath, JSON.stringify({event: 'verify-request', ...entry}) + '\n');
  } catch (e) {
    console.error('failed to write verify log', e.message);
  }
  try {
    const r = await axios.post(`${aiUrl}/verify`, req.body, {timeout: 10000});
    try {
      fs.appendFileSync(logPath, JSON.stringify({event: 'verify-response', status: r.status, data: r.data}) + '\n');
    } catch (e) { console.error('failed to write verify response', e.message); }
    res.json(r.data);
  } catch (err) {
    const logErr = {event: 'verify-error', message: err.message};
    if (err.response) {
      logErr.status = err.response.status;
      logErr.data = err.response.data;
    }
    try { fs.appendFileSync(logPath, JSON.stringify(logErr) + '\n'); } catch (e) { console.error('failed to write verify error', e.message); }
    console.error('verify proxy error', err && err.message);
    res.status(502).json({error: 'ai-unavailable', detail: err.message});
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend listening ${PORT}`));
