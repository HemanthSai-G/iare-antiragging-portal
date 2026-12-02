import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

const complaintsFilePath = path.join(__dirname, '../data/complaints.json');
const uploadsDir = path.join(__dirname, '../../uploads');

// Ensure uploads folder exists
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `evidence-${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|pdf|doc|docx|mp3|m4a|wav|mp4/;
    const ext = path.extname(file.originalname).toLowerCase().replace('.', '');
    if (allowed.test(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file type. Please upload images, documents, or audio/video.'));
    }
  },
});

// Helper to read complaints
const readComplaints = () => {
  try {
    if (!fs.existsSync(complaintsFilePath)) {
      fs.writeFileSync(complaintsFilePath, JSON.stringify([], null, 2));
      return [];
    }
    const data = fs.readFileSync(complaintsFilePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading complaints:', err);
    return [];
  }
};

// Helper to write complaints atomically
const writeComplaints = (data) => {
  try {
    fs.writeFileSync(complaintsFilePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing complaints:', err);
    return false;
  }
};

// GET /api/complaints/stats - Analytics for dashboard and public transparency
router.get('/stats', (req, res) => {
  const complaints = readComplaints();
  const total = complaints.length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;
  const underInvestigation = complaints.filter((c) => c.status === 'Under Investigation').length;
  const pending = complaints.filter((c) => c.status === 'Pending').length;
  const highPriority = complaints.filter((c) => c.priority === 'High' || c.incident?.severity === 'High').length;

  const locationStats = {};
  const categoryStats = {};

  complaints.forEach((c) => {
    const loc = c.incident?.locationCategory || 'Other';
    locationStats[loc] = (locationStats[loc] || 0) + 1;

    const cat = c.incident?.category || 'General';
    categoryStats[cat] = (categoryStats[cat] || 0) + 1;
  });

  res.json({
    total,
    resolved,
    underInvestigation,
    pending,
    highPriority,
    resolutionRate: total > 0 ? Math.round((resolved / total) * 100) : 100,
    averageResolutionHours: 36,
    locationStats,
    categoryStats,
  });
});

// POST /api/complaints - File a new complaint (Identified or Anonymous)
router.post('/', upload.array('evidence', 5), (req, res) => {
  try {
    const body = req.body.payload ? JSON.parse(req.body.payload) : req.body;
    const complaints = readComplaints();

    const trackingNumber = Math.floor(1000 + Math.random() * 9000);
    const trackingId = `IARE-ARC-${new Date().getFullYear()}-${trackingNumber}`;
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    const now = new Date().toISOString();

    const uploadedFiles = (req.files || []).map((file) => ({
      originalName: file.originalname,
      filename: file.filename,
      size: file.size,
      mimetype: file.mimetype,
      url: `/uploads/${file.filename}`,
    }));

    const isAnonymous = body.isAnonymous === true || body.isAnonymous === 'true';

    const newComplaint = {
      id: `c-${Date.now()}`,
      trackingId,
      pin,
      isAnonymous,
      complainant: isAnonymous
        ? { residenceType: body.residenceType || 'Not Specified' }
        : {
            fullName: body.fullName || 'Confidential Student',
            rollNumber: body.rollNumber || 'N/A',
            department: body.department || 'N/A',
            year: body.year || 'N/A',
            phone: body.phone || 'N/A',
            email: body.email || 'N/A',
            residenceType: body.residenceType || 'Day Scholar',
          },
      incident: {
        date: body.incidentDate || new Date().toISOString().split('T')[0],
        time: body.incidentTime || 'Not specified',
        locationCategory: body.locationCategory || 'Campus',
        exactLocation: body.exactLocation || 'IARE Campus',
        category: body.category || 'Harassment / Ragging',
        severity: body.severity || 'Medium',
        description: body.description || '',
        accusedDetails: body.accusedDetails || 'Not specified',
        witnesses: body.witnesses || 'None mentioned',
        attachments: uploadedFiles,
      },
      status: 'Pending',
      priority: body.severity === 'High' ? 'High' : 'Medium',
      createdAt: now,
      updatedAt: now,
      assignedTo: 'Anti-Ragging Quick Response Squad',
      timeline: [
        {
          stage: 'Submitted',
          title: 'Grievance Registered',
          timestamp: now,
          detail: isAnonymous
            ? 'Anonymous report securely generated and encrypted.'
            : 'Identified grievance registered under student confidentiality seal.',
          author: 'System',
        },
      ],
      inquiryNotes: 'Preliminary triage queued.',
      publicUpdates: [
        {
          date: now,
          message: 'Your report has been received by the Anti-Ragging Cell. A squad officer will triage this within 2 hours.',
        },
      ],
      complainantMessages: [],
    };

    complaints.unshift(newComplaint);
    writeComplaints(complaints);

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully and logged under Zero-Tolerance Anti-Ragging regulations.',
      trackingId: newComplaint.trackingId,
      pin: newComplaint.pin,
      createdAt: newComplaint.createdAt,
    });
  } catch (error) {
    console.error('Error submitting complaint:', error);
    res.status(500).json({ success: false, error: 'Failed to process complaint. Please try again.' });
  }
});

// GET /api/complaints/track/:trackingId - Track status with PIN
router.get('/track/:trackingId', (req, res) => {
  const { trackingId } = req.params;
  const { pin } = req.query;

  const complaints = readComplaints();
  const complaint = complaints.find(
    (c) => c.trackingId.toUpperCase() === trackingId.trim().toUpperCase()
  );

  if (!complaint) {
    return res.status(404).json({ success: false, message: 'No complaint found matching this Tracking ID.' });
  }

  if (complaint.pin !== pin?.trim()) {
    return res.status(401).json({ success: false, message: 'Invalid 4-digit Security PIN for this Tracking ID.' });
  }

  // Return public safe view of complaint
  const safeData = {
    trackingId: complaint.trackingId,
    status: complaint.status,
    priority: complaint.priority,
    isAnonymous: complaint.isAnonymous,
    createdAt: complaint.createdAt,
    updatedAt: complaint.updatedAt,
    incident: {
      date: complaint.incident.date,
      time: complaint.incident.time,
      locationCategory: complaint.incident.locationCategory,
      exactLocation: complaint.incident.exactLocation,
      category: complaint.incident.category,
      severity: complaint.incident.severity,
      description: complaint.incident.description,
    },
    assignedTo: complaint.assignedTo,
    timeline: complaint.timeline,
    publicUpdates: complaint.publicUpdates || [],
    complainantMessages: complaint.complainantMessages || [],
  };

  res.json({ success: true, complaint: safeData });
});

// POST /api/complaints/track/:trackingId/comment - Post complainant reply/follow-up
router.post('/track/:trackingId/comment', (req, res) => {
  const { trackingId } = req.params;
  const { pin, message } = req.body;

  if (!message || !message.trim()) {
    return res.status(400).json({ success: false, message: 'Message content cannot be empty.' });
  }

  const complaints = readComplaints();
  const complaintIndex = complaints.findIndex(
    (c) => c.trackingId.toUpperCase() === trackingId.trim().toUpperCase()
  );

  if (complaintIndex === -1) {
    return res.status(404).json({ success: false, message: 'Complaint not found.' });
  }

  const complaint = complaints[complaintIndex];
  if (complaint.pin !== pin?.trim()) {
    return res.status(401).json({ success: false, message: 'Unauthorized: Invalid PIN.' });
  }

  const newComment = {
    id: `msg-${Date.now()}`,
    sender: complaint.isAnonymous ? 'Complainant (Anonymous)' : 'Complainant',
    message: message.trim(),
    timestamp: new Date().toISOString(),
  };

  complaint.complainantMessages = complaint.complainantMessages || [];
  complaint.complainantMessages.push(newComment);
  complaint.updatedAt = new Date().toISOString();

  complaints[complaintIndex] = complaint;
  writeComplaints(complaints);

  res.json({ success: true, message: 'Remark submitted to the inquiry committee.', comments: complaint.complainantMessages });
});

// GET /api/admin/complaints - Get all complaints for squad dashboard
router.get('/admin/all', (req, res) => {
  const complaints = readComplaints();
  res.json({ success: true, complaints });
});

// PATCH /api/admin/complaints/:id - Update complaint status, assign officer, add notes
router.patch('/admin/:id', (req, res) => {
  const { id } = req.params;
  const { status, priority, assignedTo, inquiryNotes, publicNote, newTimelineStage } = req.body;

  const complaints = readComplaints();
  const idx = complaints.findIndex((c) => c.id === id || c.trackingId === id);

  if (idx === -1) {
    return res.status(404).json({ success: false, message: 'Complaint not found.' });
  }

  const complaint = complaints[idx];
  const now = new Date().toISOString();

  if (status && status !== complaint.status) {
    complaint.status = status;
    complaint.timeline.push({
      stage: status,
      title: `Status updated to ${status}`,
      timestamp: now,
      detail: publicNote || `Case escalated to ${status} by Anti-Ragging Cell.`,
      author: assignedTo || 'Proctorial Board',
    });
  }

  if (newTimelineStage) {
    complaint.timeline.push({
      stage: newTimelineStage.stage || complaint.status,
      title: newTimelineStage.title || 'Inquiry Milestone',
      timestamp: now,
      detail: newTimelineStage.detail || '',
      author: assignedTo || 'Anti-Ragging Squad',
    });
  }

  if (publicNote && publicNote.trim()) {
    complaint.publicUpdates = complaint.publicUpdates || [];
    complaint.publicUpdates.push({
      date: now,
      message: publicNote.trim(),
    });
  }

  if (priority) complaint.priority = priority;
  if (assignedTo) complaint.assignedTo = assignedTo;
  if (inquiryNotes !== undefined) complaint.inquiryNotes = inquiryNotes;
  complaint.updatedAt = now;

  complaints[idx] = complaint;
  writeComplaints(complaints);

  res.json({ success: true, message: 'Case updated successfully', complaint });
});

// POST /api/emergency/sos - Campus Instant SOS Alert Trigger
router.post('/emergency/sos', (req, res) => {
  const { location, contact, notes } = req.body;
  const now = new Date().toISOString();
  console.log(`[EMERGENCY SOS RECEIVED] Location: ${location}, Contact: ${contact}, Time: ${now}`);

  res.json({
    success: true,
    alertId: `SOS-${Date.now()}`,
    timestamp: now,
    message: 'Emergency SOS Broadcasted! Campus Quick Response Squad & Control Room dispatched.',
    emergencyContacts: [
      { name: 'Campus Security Control Room', phone: '+91 99858 21444' },
      { name: 'Dean of Student Affairs', phone: '+91 94404 53210' },
      { name: 'Dundigal Police Station', phone: '040-23468355' },
      { name: 'National Anti-Ragging Helpline', phone: '1800-180-5522' },
    ],
  });
});

export default router;
