# IARE Anti-Ragging Management & Redressal Portal

A modern, comprehensive, and responsive full-stack Anti-Ragging Management & Grievance Redressal System built specifically for the **Institute of Aeronautical Engineering (IARE), Dundigal, Hyderabad** (Autonomous | NAAC 'A++' Grade | Affiliated to JNTUH).

Built in strict compliance with the **UGC Regulations on Curbing the Menace of Ragging in Higher Educational Institutions, 2009**, the **Telangana Prohibition of Ragging Act No. 26 of 1997**, and directives of the **Hon'ble Supreme Court of India**.

---

## 🌟 Key Features

### 1. 🚨 24/7 Emergency SOS & Rapid Campus Patrol Dispatch
- **1-Tap Campus Security Trigger**: Instant location beacon transmission (Kalam Hostel, Kalpana Chawla Hostel, Bus Bay, Canteen Gazebo, Academic Blocks, Main Gate).
- **Direct Dial Hotlines**: One-tap calls to Campus Control Room (`+91 99858 21444`), UGC National Helpline (`1800-180-5522`), Dean of Student Affairs, and Dundigal Police Station.
- Persistent floating SOS button accessible from any screen on desktop and mobile.

### 2. 📝 Confidential & 100% Anonymous Grievance Registration
- **Dual Reporting Modes**:
  - **100% Anonymous**: Zero personal details recorded. Generates a secure encrypted Tracking ID and 4-digit PIN.
  - **Confidential (Identified)**: Full Name, Roll No, Branch, Year, Phone, and Residence Status sealed under student protection protocols.
- **Incident Particulars**: Date, Time, Specific Campus Location Zone, Category of Ragging, and Perceived Severity level.
- **Evidence Uploads**: Multi-file attachment support for screenshots, photos, documents, and audio recordings.
- **Instant Digital Receipt**: Downloadable/printable formal receipt with unique tracking credentials.

### 3. 🔍 Real-Time Case Tracker & Secure Inquiry Communication
- Search by **Tracking ID** (e.g. `IARE-ARC-2026-XXXX`) and **Security PIN**.
- **Interactive Multi-Stage Progress Timeline**: `Submitted` $\rightarrow$ `Triaged` $\rightarrow$ `Inquiry in Progress` $\rightarrow$ `Disciplinary Board Convened` $\rightarrow$ `Resolved / Action Taken`.
- **Public Directives Bulletin**: Real-time hearing updates from the Proctorial Board.
- **Two-Way Complainant Channel**: Enables the student to safely post follow-up remarks, witness accounts, and evidence directly to the inquiry officer without exposing their identity.
- Pre-seeded **Quick Test Cases** for one-click demonstration.

### 4. 🛡️ Anti-Ragging Squad & Administrative Control Center
- Restricted login for Dean of Student Affairs, Proctorial Board, and Flying Squad In-charges.
- **Analytics Overview**: Live metrics for Total Cases, Pending Triage, Active Investigations, Resolution Rate, and Hotspot breakdowns.
- **Case Dossier & Pipeline**: Comprehensive table with status filters (`All`, `Pending`, `Under Investigation`, `Resolved`) and search.
- **Investigation Actions**:
  - Update case status and priority.
  - Assign lead squad officers (Chief Warden, HODs, Proctorial Board).
  - Broadcast public status notes to the student's tracker.
  - Record internal confidential meeting minutes.
  - Print formal inquiry reports for university disciplinary records.

### 5. 👥 Committee & Flying Squad Directory
- Searchable directory of the IARE Anti-Ragging Committee (Chairman/Principal, Dean, HODs, Wardens, Police SHO Dundigal, NGO representative, Student ambassadors).
- Flying Squad patrol schedules across hostels, transit buses, and campus quadrangles.
- Direct contact cards with phone numbers, emails, and office locations.

### 6. ⚖️ Statutory Legal Framework & UGC Affidavit Guide
- Clear breakdown of penalties under Telangana Act No. 26 and IPC/BNS (6 months to 10 years imprisonment, rustication, fine up to ₹2,50,000).
- Step-by-step interactive tutorial for completing the mandatory annual online student and parent undertaking at `www.antiragging.in` (with IARE AISHE code `C-19760`).
- Frequently Asked Questions (FAQ).

### 7. 🎓 Interactive Student Anti-Ragging Pledge & Certificate Generator
- Allows students to affirm the anti-ragging honor code by entering their name and roll number.
- Generates a personalized, print-ready **IARE Anti-Ragging Ambassador Digital Certificate & Badge** with official verification seal.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite 8, Tailwind CSS v4, Lucide React Icons, Canvas Confetti.
- **Backend**: Node.js, Express.js, Multer (multipart evidence upload), CORS.
- **Storage**: Persistent JSON database with atomic writes (`server/data/complaints.json` and `server/data/committee.json`), pre-seeded with realistic cases.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended; tested on v22.19.0)
- npm (v9 or higher; tested on v10.9.3)

### Installation
From the root directory:
```bash
# Install root dependencies
npm install

# Install client dependencies
npm --prefix client install
```

### Running the Application

#### Option A: Unified Production Server (Recommended)
Builds the client and serves the full app and API on port 5000:
```bash
npm run build
npm start
```
Open **[http://localhost:5000](http://localhost:5000)** in your browser.

#### Option B: Concurrent Development Mode
Runs both backend Express API (port 5000) and Vite React Hot-Reload Server (port 5173):
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## 🔑 Default Credentials for Evaluation

| Role | Username | Password |
| :--- | :--- | :--- |
| **Anti-Ragging Squad Admin** | `admin` | `iare@2026` |
| **Dean of Student Affairs** | `dean` | `iare@antiragging` |
| **Alternate Admin** | `iare_admin` | `admin123` |

### Pre-Seeded Demonstration Cases

| Case Type | Tracking ID | PIN | Status |
| :--- | :--- | :--- | :--- |
| **Hostel Intimidation** | `IARE-ARC-2026-4819` | `3921` | `Resolved` |
| **Bus Transit Harassment** | `IARE-ARC-2026-7734` | `5128` | `Under Investigation` |
| **Canteen Teasing** | `IARE-ARC-2026-9205` | `8412` | `Pending` |

---

## 🏛️ Institutional Compliance
- **Institution**: Institute of Aeronautical Engineering (IARE)
- **Location**: Dundigal, Gandimaisamma Mandal, Medchal-Malkajgiri District, Hyderabad - 500043, Telangana
- **Affiliation**: JNTUH Hyderabad | Autonomous | NAAC 'A++' Grade
- **UGC 24x7 Helpline**: 1800-180-5522 | `helpline@antiragging.in`
- **IARE Campus Control**: +91 99858 21444 | `antiragging@iare.ac.in`
