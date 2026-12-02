# Walkthrough: IARE Anti-Ragging Management & Redressal System

We have created the official **Anti-Ragging Management & Redressal Portal** for the **Institute of Aeronautical Engineering (IARE), Dundigal, Hyderabad**.

---

## 🌟 What Was Built

### 1. 🚨 24/7 Emergency SOS & Rapid Campus Patrol Dispatch
- **1-Click Campus Security Dispatch**: Transmits a high-priority location beacon to the IARE Quick Response Squad and Campus Security Control Room.
- **Direct Dial Hotlines**: One-tap calls to National Toll-Free (`1800-180-5522`), IARE Campus Control (`+91 99858 21444`), Dean of Student Affairs, and Dundigal Police Station (`040-23468355`).
- **Persistent Floating SOS Action Button**: Accessible from anywhere across all screens and scroll positions.

### 2. 📝 Confidential & Anonymous Grievance Filing
- **Flexible Reporting Modes**:
  - **100% Anonymous Mode**: Zero personal details stored; generates encrypted Tracking ID and 4-digit PIN.
  - **Confidential (Identified) Mode**: Full Name, Roll No, Branch, Year, Phone, and Residence Status sealed under student confidentiality protocol.
- **Incident Particulars**: Date, Time, Specific Location (Kalam Hostel, Kalpana Chawla Hostel, Bus Fleet, Canteen Gazebo, etc.), Category of Ragging, and Perceived Severity level (`High`, `Medium`, `Low`).
- **Evidence Uploads**: Multi-file attachment handling with Multer for screenshots, photos, audio, and documents.
- **Instant Digital Receipt**: Generates a secure acknowledgment card with credentials, copy-to-clipboard, and printable receipt.

### 3. 🔍 Real-Time Case Tracker & Secure Student Inquiry Channel
- Enter **Tracking ID** and **PIN** to view live case status.
- **Multi-Stage Visual Timeline**: Chronological records of `Submitted` $\rightarrow$ `Triaged` $\rightarrow$ `Inquiry in Progress` $\rightarrow$ `Disciplinary Board Convened` $\rightarrow$ `Resolved / Action Taken`.
- **Two-Way Complainant Communication**: Complainant can post follow-up remarks, witness accounts, or questions directly to the investigating squad without revealing their identity.
- **One-Click Demo Presets**: Test `Resolved`, `Under Investigation`, or `Pending` cases with 1 click.

### 4. 🛡️ Anti-Ragging Squad & Administrative Dashboard
- Secure login for Proctorial Board and Squad members (`admin` / `iare@2026`).
- **Live Analytics**: Total cases, Pending triage, Active investigations, Resolution rate, and Hotspot breakdown.
- **Investigation Dossier Modal**:
  - Review full incident details and evidence files.
  - Update status (`Pending`, `Under Investigation`, `Disciplinary Hearing`, `Resolved`).
  - Assign lead squad officers.
  - Broadcast public status notes directly to the student's tracker.
  - Record confidential proctorial board meeting minutes.
  - Print formal university disciplinary inquiry reports.

### 5. 👥 Committee & Flying Squad Directory
- Complete listing of IARE Anti-Ragging Committee members (Principal, Dean, HODs, Wardens, Police SHO Dundigal, NGO representative, Student council).
- Flying Squad patrol zones with daily night inspection schedules.
- Direct contact cards with phone, email, and campus office locations.

### 6. ⚖️ Legal Framework & Mandatory UGC Undertaking Guide
- Detailed breakdown of penalties under Telangana Act No. 26 and IPC/BNS (6 months to 10 years imprisonment, rustication, fine up to ₹2,50,000).
- Step-by-step interactive tutorial for completing the mandatory annual online student and parent undertaking at `www.antiragging.in` (with IARE AISHE code `C-19760`).
- Frequently Asked Questions (FAQ) answering common student concerns.

### 7. 🎓 Student Anti-Ragging Pledge & Digital Certificate
- Interactive pledge generator where students affirm the anti-ragging code of conduct.
- Generates a personalized, print-ready **IARE Anti-Ragging Ambassador Digital Certificate & Badge** with official verification seal.

---

## 🧪 Verification & Testing Results

### Automated API & Build Validation
- **Client Build**: `npm --prefix client run build` passed in 321ms with zero errors.
- **Health Check**: `GET /api/health` returned `200 OK` with institutional metadata.
- **Committee Directory**: `GET /api/committee` returned active committee members, squads, and emergency hotlines.
- **Analytics Endpoint**: `GET /api/complaints/stats` calculated real-time counts, resolution rates, and location breakdowns.

### Functional End-to-End Workflow Validation
1. **Lodge Grievance Test**:
   - Filed a test grievance via `POST /api/complaints` with high severity.
   - Verified auto-generation of unique Tracking ID `IARE-ARC-2026-3326` and PIN `1580`.
2. **Student Tracking Test**:
   - Queried `GET /api/complaints/track/IARE-ARC-2026-3326?pin=1580`.
   - Verified initial `Pending` status and `Submitted` timeline milestone.
3. **Student Follow-Up Communication Test**:
   - Sent a follow-up remark via `POST /api/complaints/track/IARE-ARC-2026-3326/comment`.
   - Confirmed message appended to case history.
4. **Squad Admin Workflow Test**:
   - Authenticated with `POST /api/admin/login` (`admin` / `iare@2026`).
   - Escalated case to `Under Investigation` and assigned `Dr. K. Srinivas & Chief Warden` via `PATCH /api/complaints/admin/:id`.
   - Re-queried student tracker and confirmed the timeline and public notice updated in real time.
5. **Emergency SOS Test**:
   - Triggered `POST /api/complaints/emergency/sos`.
   - Verified alert broadcast confirmation with campus control room response.

---

## 💻 How to Run

The server is currently running in the background on port 5000:
- **Web Portal URL**: [http://localhost:5000](http://localhost:5000)

To start the project in the future:
```bash
# Unified server (serves frontend + API)
npm start

# OR hot-reloading development mode
npm run dev
```

### Evaluation Credentials:
- **Squad Admin**: `admin` / `iare@2026`
- **Dean of Student Affairs**: `dean` / `iare@antiragging`
