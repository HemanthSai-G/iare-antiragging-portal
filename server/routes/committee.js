import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

const committeeFilePath = path.join(__dirname, '../data/committee.json');

const getCommitteeData = () => {
  try {
    const data = fs.readFileSync(committeeFilePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading committee data:', err);
    return { institution: {}, emergencyHotlines: [], committeeMembers: [], antiRaggingSquads: [] };
  }
};

// GET /api/committee - Get all committee and hotline information
router.get('/', (req, res) => {
  const data = getCommitteeData();
  res.json({ success: true, data });
});

// GET /api/committee/hotlines - Emergency quick list
router.get('/hotlines', (req, res) => {
  const data = getCommitteeData();
  res.json({ success: true, hotlines: data.emergencyHotlines });
});

export default router;
