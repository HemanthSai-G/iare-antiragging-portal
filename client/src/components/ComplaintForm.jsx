import React, { useState } from 'react';
import { 
  Shield, UserCheck, EyeOff, Upload, CheckCircle2, AlertTriangle, 
  Calendar, Clock, MapPin, FileCheck, Copy, Check, Printer, ArrowRight 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ComplaintForm({ onComplaintSubmitted, onTrackDirectly }) {
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    rollNumber: '',
    department: 'Computer Science & Engineering',
    year: '1st Year',
    phone: '',
    email: '',
    residenceType: 'Day Scholar',
    incidentDate: new Date().toISOString().split('T')[0],
    incidentTime: '14:00',
    locationCategory: 'Hostel Block',
    exactLocation: '',
    category: 'Verbal Intimidation & Forcing Submissive Behavior',
    severity: 'Medium',
    accusedDetails: '',
    witnesses: '',
    description: '',
  });

  const [files, setFiles] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const departments = [
    'Computer Science & Engineering (CSE)',
    'CSE - Artificial Intelligence & Machine Learning (AI&ML)',
    'CSE - Data Science (DS)',
    'CSE - Cyber Security (CS)',
    'Information Technology (IT)',
    'Aeronautical Engineering (Aero)',
    'Mechanical Engineering (Mech)',
    'Electronics & Communication Engineering (ECE)',
    'Electrical & Electronics Engineering (EEE)',
    'Civil Engineering (Civil)',
    'Master of Business Administration (MBA)',
  ];

  const locations = [
    'Hostel Block (Kalam / Kalpana Chawla / Maruthi)',
    'College Bus Transit / Bus Stop',
    'Central Canteen & Gazebo Area',
    'Classroom / Laboratory Corridor',
    'Library & Reading Hall',
    'Sports Complex & Grounds',
    'Digital / Online (WhatsApp, Instagram, Social Media)',
    'Outside Campus Boundary (Dundigal / ORR vicinity)',
  ];

  const categories = [
    'Verbal Intimidation & Forcing Submissive Behavior',
    'Physical Assault / Threat of Violence',
    'Forced Dress Code / Haircut / Degrading Attire',
    'Financial Extortion / Forcing to Buy Food/Items',
    'Deprivation of College Bus Seats',
    'Hostel Night Summons & Forced Labor/Chores',
    'Cyber Harassment / Degrading Social Media Posts',
    'Sexual Harassment / Obscene Behavior',
    'Other Form of Ragging / Bullying',
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.description.trim()) {
      alert('Please provide a description of the incident.');
      return;
    }

    setIsSubmitting(true);

    try {
      const dataPayload = new FormData();
      const payload = {
        ...formData,
        isAnonymous,
      };

      dataPayload.append('payload', JSON.stringify(payload));
      files.forEach((file) => {
        dataPayload.append('evidence', file);
      });

      const res = await fetch('/api/complaints', {
        method: 'POST',
        body: dataPayload,
      });

      const data = await res.json();
      if (data.success) {
        setSubmittedResult(data);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
        if (onComplaintSubmitted) onComplaintSubmitted(data);
      } else {
        alert(data.error || 'Failed to submit complaint. Please check fields.');
      }
    } catch (err) {
      console.error(err);
      alert('Network error submitting complaint. Make sure server is reachable.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyCredentials = () => {
    if (!submittedResult) return;
    const text = `IARE Anti-Ragging Complaint\nTracking ID: ${submittedResult.trackingId}\nSecurity PIN: ${submittedResult.pin}\nSubmitted: ${submittedResult.createdAt}\nTrack at: ${window.location.origin}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  // If successfully submitted, display receipt card
  if (submittedResult) {
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-300">
        <div className="bg-white rounded-3xl p-8 border-2 border-emerald-500 shadow-xl text-center space-y-6 relative overflow-hidden">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full uppercase tracking-wider">
              Grievance Registered Successfully
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
              Your Safety is Under Official Protection
            </h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">
              Your grievance has been encrypted and routed immediately to the <strong>IARE Anti-Ragging Cell</strong> and <strong>Proctorial Board</strong>. Please save your Tracking credentials below.
            </p>
          </div>

          {/* Credentials Box */}
          <div className="p-6 bg-slate-900 text-white rounded-2xl max-w-md mx-auto space-y-4 shadow-lg border border-slate-800">
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1">
                Your Unique Tracking ID
              </div>
              <div className="text-2xl sm:text-3xl font-mono font-extrabold text-amber-400 select-all">
                {submittedResult.trackingId}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-around">
              <div>
                <div className="text-xs text-slate-400">Security PIN</div>
                <div className="text-xl font-mono font-bold text-white tracking-widest select-all">
                  {submittedResult.pin}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Identity Mode</div>
                <div className="text-xs font-bold text-emerald-400 uppercase">
                  {isAnonymous ? '100% Anonymous' : 'Confidential (Identified)'}
                </div>
              </div>
            </div>

            <button
              onClick={handleCopyCredentials}
              className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied to Clipboard!' : 'Copy Tracking ID & PIN'}
            </button>
          </div>

          {/* Next Steps Card */}
          <div className="p-4 bg-blue-50 text-blue-900 rounded-xl text-xs sm:text-sm text-left border border-blue-200 space-y-2 max-w-xl mx-auto">
            <div className="font-bold flex items-center gap-1.5 text-blue-950">
              <Shield className="w-4 h-4 text-blue-600" /> What Happens Next?
            </div>
            <ul className="list-disc list-inside space-y-1 text-xs text-blue-800">
              <li>The Anti-Ragging Quick Response Squad will review CCTV / witness accounts.</li>
              <li>You can check real-time progress updates anytime on the <strong>Track Complaint</strong> page.</li>
              <li>You can also post additional remarks or evidence safely through your tracking code.</li>
              <li>If you are in immediate danger, use the <strong>Emergency SOS</strong> button immediately.</li>
            </ul>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onTrackDirectly(submittedResult.trackingId, submittedResult.pin)}
              className="px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold text-sm shadow-md flex items-center gap-2"
            >
              <span>Track This Case Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={handlePrint}
              className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-sm flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save Acknowledgment</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Title & Introduction */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-xs font-bold uppercase tracking-wider">
          <Shield className="w-3.5 h-3.5 text-blue-700" /> Statutory Grievance Redressal
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
          Lodge an Anti-Ragging Grievance
        </h2>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
          Every complaint filed at IARE is handled with utmost urgency, neutrality, and confidentiality by the Proctorial Board & Anti-Ragging Squad under UGC Regulations.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md space-y-8">
        {/* Section 1: Confidentiality & Identity Choice */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 font-heading flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center font-mono">1</span>
              Choose Reporting Mode
            </h3>
            <span className="text-xs text-slate-500 font-medium">Your identity is protected under law</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Confidential Identified Option */}
            <div
              onClick={() => setIsAnonymous(false)}
              className={`p-5 rounded-2xl border-2 cursor-pointer transition flex flex-col justify-between ${
                !isAnonymous
                  ? 'border-blue-700 bg-blue-50/50 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-2 bg-blue-100 text-blue-800 rounded-xl">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${!isAnonymous ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-300'}`}>
                    {!isAnonymous && <Check className="w-3 h-3" />}
                  </div>
                </div>
                <div className="font-bold text-slate-900 text-sm">Confidential (Identified)</div>
                <p className="text-xs text-slate-600">
                  Your identity is sealed and accessible only to the Chairman & Dean. Allows the squad to give you personalized security assistance and updates.
                </p>
              </div>
            </div>

            {/* 100% Anonymous Option */}
            <div
              onClick={() => setIsAnonymous(true)}
              className={`p-5 rounded-2xl border-2 cursor-pointer transition flex flex-col justify-between ${
                isAnonymous
                  ? 'border-amber-600 bg-amber-50/50 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-2 bg-amber-100 text-amber-800 rounded-xl">
                    <EyeOff className="w-5 h-5" />
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isAnonymous ? 'border-amber-600 bg-amber-600 text-white' : 'border-slate-300'}`}>
                    {isAnonymous && <Check className="w-3 h-3" />}
                  </div>
                </div>
                <div className="font-bold text-slate-900 text-sm">100% Anonymous Report</div>
                <p className="text-xs text-slate-600">
                  No personal details recorded. You will be assigned a secure Tracking ID & PIN to check progress and provide follow-up remarks without revealing your name.
                </p>
              </div>
            </div>
          </div>

          {/* Non-anonymous student details fields */}
          {!isAnonymous && (
            <div className="pt-4 p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-4 animate-in fade-in duration-200">
              <div className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Student Identification (Protected under Confidentiality Seal)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    name="fullName"
                    placeholder="e.g. Rahul Sharma"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Roll Number / Hall Ticket *</label>
                  <input
                    type="text"
                    required
                    name="rollNumber"
                    placeholder="e.g. 24951A05XX"
                    value={formData.rollNumber}
                    onChange={handleInputChange}
                    className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Branch / Department *</label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    {departments.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Current Academic Year *</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleInputChange}
                    className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    <option value="1st Year">1st Year (B.Tech)</option>
                    <option value="2nd Year">2nd Year (B.Tech)</option>
                    <option value="3rd Year">3rd Year (B.Tech)</option>
                    <option value="4th Year">4th Year (B.Tech)</option>
                    <option value="MBA 1st Year">MBA 1st Year</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Contact Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    name="phone"
                    placeholder="e.g. 9876543210"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Official / Personal Email *</label>
                  <input
                    type="email"
                    required
                    name="email"
                    placeholder="e.g. student@iare.ac.in"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Residence Type for both */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Student Residence Status:</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                <input
                  type="radio"
                  name="residenceType"
                  value="Hostel"
                  checked={formData.residenceType === 'Hostel'}
                  onChange={handleInputChange}
                  className="text-blue-600 focus:ring-blue-500"
                />
                Hostel Resident (Campus / Attached)
              </label>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                <input
                  type="radio"
                  name="residenceType"
                  value="Day Scholar"
                  checked={formData.residenceType === 'Day Scholar'}
                  onChange={handleInputChange}
                  className="text-blue-600 focus:ring-blue-500"
                />
                Day Scholar (College Bus / Private Transit)
              </label>
            </div>
          </div>
        </div>

        {/* Section 2: Incident Particulars */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 font-heading flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center font-mono">2</span>
              Incident Particulars
            </h3>
            <span className="text-xs text-slate-500">Date, location & nature</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-600" /> Date of Occurrence *
              </label>
              <input
                type="date"
                required
                name="incidentDate"
                value={formData.incidentDate}
                onChange={handleInputChange}
                className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-600" /> Approximate Time *
              </label>
              <input
                type="time"
                required
                name="incidentTime"
                value={formData.incidentTime}
                onChange={handleInputChange}
                className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-blue-600" /> Location Zone *
              </label>
              <select
                name="locationCategory"
                value={formData.locationCategory}
                onChange={handleInputChange}
                className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Exact Location / Room / Bus Route *</label>
              <input
                type="text"
                required
                name="exactLocation"
                placeholder="e.g. Kalam Hostel 2nd floor Room 204 or Bus #18"
                value={formData.exactLocation}
                onChange={handleInputChange}
                className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Category / Nature of Grievance *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Perceived Urgency / Severity Level *</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { level: 'Low', desc: 'Mild verbal teasing, first occurrence' },
                  { level: 'Medium', desc: 'Recurrent pressure, harassment, extortion' },
                  { level: 'High', desc: 'Threat of physical harm, violence, danger' },
                ].map((s) => (
                  <label
                    key={s.level}
                    className={`p-3 rounded-xl border text-center cursor-pointer transition ${
                      formData.severity === s.level
                        ? s.level === 'High'
                          ? 'border-red-600 bg-red-50 text-red-900 font-bold'
                          : s.level === 'Medium'
                          ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold'
                          : 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="severity"
                      value={s.level}
                      checked={formData.severity === s.level}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className="text-xs font-extrabold">{s.level} Severity</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{s.desc}</div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Accused & Detailed Description */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 font-heading flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center font-mono">3</span>
              Accused Details & Narrative
            </h3>
            <span className="text-xs text-slate-500">Provide as much detail as possible</span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Details of Accused Individuals (Names, Roll Numbers, Branch, Year, or Physical Description):
              </label>
              <input
                type="text"
                name="accusedDetails"
                placeholder="e.g. 2 seniors from 3rd year Mech, one known as 'Vikram' with spectacles"
                value={formData.accusedDetails}
                onChange={handleInputChange}
                className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Witnesses or Persons Present (Optional):
              </label>
              <input
                type="text"
                name="witnesses"
                placeholder="e.g. Roommates in 204, Bus driver Mr. Ramesh, Canteen security guard"
                value={formData.witnesses}
                onChange={handleInputChange}
                className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Comprehensive Narrative of the Incident *
              </label>
              <textarea
                required
                rows={4}
                name="description"
                placeholder="Please describe chronologically what happened, words spoken, physical gestures, threats, or demands made..."
                value={formData.description}
                onChange={handleInputChange}
                className="w-full text-sm border border-slate-300 rounded-xl p-3 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none leading-relaxed"
              ></textarea>
            </div>

            {/* Evidence attachment */}
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
                <Upload className="w-3.5 h-3.5 text-blue-600" /> Supporting Evidence (Screenshots, Photos, Documents, Audio) (Max 5 files):
              </label>
              <input
                type="file"
                multiple
                accept="image/*,.pdf,.doc,.docx,audio/*,video/*"
                onChange={handleFileChange}
                className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
              />
              {files.length > 0 && (
                <div className="mt-2 text-xs text-slate-600">
                  {files.length} file(s) selected: {files.map((f) => f.name).join(', ')}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Declaration & Submit */}
        <div className="pt-4 border-t border-slate-200 space-y-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              required
              className="mt-1 rounded text-blue-600 focus:ring-blue-500"
            />
            <span className="text-xs text-slate-600 leading-relaxed">
              I affirm that the particulars stated herein are true and correct to the best of my knowledge and belief. I understand that lodging false allegations is punishable under institutional proctorial guidelines.
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 hover:from-blue-950 hover:to-indigo-950 text-white font-bold rounded-2xl shadow-lg hover:shadow-blue-900/30 transition-all flex items-center justify-center gap-2 text-base active:scale-[0.99] disabled:opacity-50"
          >
            <FileCheck className="w-5 h-5 text-amber-400" />
            <span>{isSubmitting ? 'ENCRYPTING & SUBMITTING...' : 'SUBMIT GRIEVANCE TO ANTI-RAGGING CELL'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
