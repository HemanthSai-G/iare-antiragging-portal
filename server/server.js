import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import complaintsRouter from './routes/complaints.js';
import committeeRouter from './routes/committee.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON body parser
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Serve evidence uploads
const uploadsPath = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}
app.use('/uploads', express.static(uploadsPath));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'IARE Anti-Ragging Redressal Portal API',
    institution: 'Institute of Aeronautical Engineering, Hyderabad',
    timestamp: new Date().toISOString(),
  });
});

// Admin authentication endpoint
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (
    (username === 'admin' && password === 'iare@2026') ||
    (username === 'dean' && password === 'iare@antiragging') ||
    (username === 'iare_admin' && password === 'admin123')
  ) {
    return res.json({
      success: true,
      token: `iare-token-${Date.now()}`,
      user: {
        username,
        role: 'Anti-Ragging Squad / Proctorial Board',
        name: username === 'dean' ? 'Dean of Student Affairs' : 'Anti-Ragging Cell Administrator',
        college: 'IARE Dundigal',
      },
    });
  }

  return res.status(401).json({
    success: false,
    message: 'Invalid credentials. Hint: use username "admin" and password "iare@2026".',
  });
});

// API Routes
app.use('/api/complaints', complaintsRouter);
app.use('/api/committee', committeeRouter);

// Serve client in production
const clientDist = path.join(__dirname, '../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
}

// Fallback catch-all for SPA
app.use((req, res) => {
  const indexPath = path.join(clientDist, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(200).send('IARE Anti-Ragging API running. In development, open client on http://localhost:5173');
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 IARE Anti-Ragging Portal Server running on port ${PORT}`);
  console.log(`🔗 API Base: http://localhost:${PORT}/api/`);
  console.log(`🛡️ Institution: Institute of Aeronautical Engineering`);
  console.log(`====================================================`);
});
