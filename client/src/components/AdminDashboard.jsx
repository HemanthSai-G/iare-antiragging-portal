import React, { useState, useEffect } from 'react';
import { 
  Lock, Shield, CheckCircle, Clock, AlertTriangle, Eye, 
  Search, Filter, UserCheck, RefreshCw, Printer, FileText, Send, User, ChevronRight, X 
} from 'lucide-react';

export default function AdminDashboard({ adminUser, onLoginSuccess, onLogout }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('iare@2026');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Dashboard state
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState(null);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCase, setSelectedCase] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Case edit inputs
  const [editStatus, setEditStatus] = useState('');
  const [editPriority, setEditPriority] = useState('');
  const [editAssignedTo, setEditAssignedTo] = useState('');
  const [publicNote, setPublicNote] = useState('');
  const [internalNote, setInternalNote] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const [resComplaints, resStats] = await Promise.all([
        fetch('/api/complaints/admin/all'),
        fetch('/api/complaints/stats'),
      ]);

      const dataComplaints = await resComplaints.json();
      const dataStats = await resStats.json();

      if (dataComplaints.success) {
        setComplaints(dataComplaints.complaints);
      }
      setStats(dataStats);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (adminUser) {
      fetchDashboardData();
    }
  }, [adminUser]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (data.success) {
        onLoginSuccess(data.user);
      } else {
        setLoginError(data.message || 'Invalid username or password.');
      }
    } catch (err) {
      console.error(err);
      setLoginError('Error connecting to login server.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const openCaseDetails = (c) => {
    setSelectedCase(c);
    setEditStatus(c.status);
    setEditPriority(c.priority || 'Medium');
    setEditAssignedTo(c.assignedTo || '');
    setInternalNote(c.inquiryNotes || '');
    setPublicNote('');
  };

  const handleUpdateCase = async (e) => {
    e.preventDefault();
    if (!selectedCase) return;

    setIsUpdating(true);
    try {
      const res = await fetch(`/api/complaints/admin/${selectedCase.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: editStatus,
          priority: editPriority,
          assignedTo: editAssignedTo,
          inquiryNotes: internalNote,
          publicNote: publicNote.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (data.success) {
        // Update local state
        setComplaints((prev) =>
          prev.map((c) => (c.id === selectedCase.id ? data.complaint : c))
        );
        setSelectedCase(data.complaint);
        setPublicNote('');
        alert('Case dossier and status updated successfully.');
        fetchDashboardData();
      } else {
        alert(data.message || 'Failed to update case.');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating case.');
    } finally {
      setIsUpdating(false);
    }
  };

  // Filter complaints
  const filteredComplaints = complaints.filter((c) => {
    const matchesFilter = filterStatus === 'ALL' || c.status === filterStatus;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      c.trackingId.toLowerCase().includes(q) ||
      (c.complainant?.fullName && c.complainant.fullName.toLowerCase().includes(q)) ||
      (c.complainant?.rollNumber && c.complainant.rollNumber.toLowerCase().includes(q)) ||
      c.incident.exactLocation.toLowerCase().includes(q) ||
      c.incident.category.toLowerCase().includes(q);

    return matchesFilter && matchesSearch;
  });

  const handlePrintDossier = () => {
    window.print();
  };

  // Login View
  if (!adminUser) {
    return (
      <div className="max-w-md mx-auto py-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-blue-900 text-amber-400 rounded-2xl flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
            Anti-Ragging Squad Login
          </h2>
          <p className="text-xs text-slate-600">
            Restricted access for IARE Proctorial Board, Committee members, and Flying Squad In-charges.
          </p>
        </div>

        <form onSubmit={handleLogin} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Squad Member ID / Username:
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-xl p-3 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Secure Password:
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-xl p-3 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          {loginError && (
            <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoggingIn}
            className="w-full py-3.5 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl shadow transition flex items-center justify-center gap-2 text-sm disabled:opacity-50"
          >
            {isLoggingIn ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
            <span>{isLoggingIn ? 'AUTHENTICATING...' : 'ACCESS SQUAD DASHBOARD'}</span>
          </button>

          {/* Quick Demo Credentials Hint */}
          <div className="pt-3 border-t border-slate-100 text-center space-y-1">
            <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
              Evaluation Credentials:
            </div>
            <div className="flex justify-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setUsername('admin');
                  setPassword('iare@2026');
                }}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 font-mono text-[11px]"
              >
                admin / iare@2026
              </button>
              <button
                type="button"
                onClick={() => {
                  setUsername('dean');
                  setPassword('iare@antiragging');
                }}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 font-mono text-[11px]"
              >
                dean / iare@antiragging
              </button>
            </div>
          </div>
        </form>
      </div>
    );
  }

  // Dashboard View
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-blue-100 text-blue-900 text-xs font-bold rounded-full uppercase tracking-wide">
              Official Session
            </span>
            <span className="text-xs text-slate-500 font-medium">IARE Proctorial Cell</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 font-heading mt-1">
            Anti-Ragging Squad Incident Dossier
          </h2>
          <p className="text-xs text-slate-600">
            Logged in as: <strong>{adminUser.name}</strong> ({adminUser.role})
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchDashboardData}
            disabled={isLoading}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center gap-1.5 transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh Feed</span>
          </button>
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 font-semibold rounded-xl text-xs transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Analytics Summary */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">Total Grievances</div>
            <div className="text-3xl font-extrabold text-slate-900 font-heading mt-1">{stats.total}</div>
            <div className="text-[11px] text-slate-500 mt-1">All recorded incidents</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-amber-200 bg-amber-50/30 shadow-xs">
            <div className="text-xs font-bold text-amber-700 uppercase tracking-wide">Pending Review</div>
            <div className="text-3xl font-extrabold text-amber-600 font-heading mt-1">{stats.pending}</div>
            <div className="text-[11px] text-amber-700/80 mt-1">Requires triage</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-blue-200 bg-blue-50/30 shadow-xs">
            <div className="text-xs font-bold text-blue-700 uppercase tracking-wide">Under Investigation</div>
            <div className="text-3xl font-extrabold text-blue-600 font-heading mt-1">{stats.underInvestigation}</div>
            <div className="text-[11px] text-blue-700/80 mt-1">Inquiry in progress</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-emerald-200 bg-emerald-50/30 shadow-xs">
            <div className="text-xs font-bold text-emerald-700 uppercase tracking-wide">Resolved / Action Taken</div>
            <div className="text-3xl font-extrabold text-emerald-600 font-heading mt-1">{stats.resolved}</div>
            <div className="text-[11px] text-emerald-700/80 mt-1">{stats.resolutionRate}% closure rate</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-red-200 bg-red-50/30 shadow-xs col-span-2 lg:col-span-1">
            <div className="text-xs font-bold text-red-700 uppercase tracking-wide">High Priority</div>
            <div className="text-3xl font-extrabold text-red-600 font-heading mt-1">{stats.highPriority}</div>
            <div className="text-[11px] text-red-700/80 mt-1">Immediate squad attention</div>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {['ALL', 'Pending', 'Under Investigation', 'Resolved'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                filterStatus === st
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search ID, Roll No, Location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-9 pr-3 py-2 border border-slate-300 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Complaints Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/75 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Case Tracking ID</th>
                <th className="py-3.5 px-4">Lodged Date</th>
                <th className="py-3.5 px-4">Complainant</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Severity</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredComplaints.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500">
                    No complaints matching current filter.
                  </td>
                </tr>
              ) : (
                filteredComplaints.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4 font-mono font-bold text-blue-900">
                      {c.trackingId}
                    </td>
                    <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                      {new Date(c.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                    </td>
                    <td className="py-3 px-4">
                      {c.isAnonymous ? (
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-900 rounded font-semibold text-[10px]">
                          Anonymous
                        </span>
                      ) : (
                        <div>
                          <div className="font-bold text-slate-900">{c.complainant?.fullName}</div>
                          <div className="text-[10px] text-slate-500 font-mono">{c.complainant?.rollNumber}</div>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 font-medium truncate max-w-[150px]">
                      {c.incident.exactLocation}
                    </td>
                    <td className="py-3 px-4 truncate max-w-[180px]">
                      {c.incident.category}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          c.priority === 'High'
                            ? 'bg-red-100 text-red-800'
                            : c.priority === 'Medium'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {c.priority}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                          c.status === 'Resolved'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                            : c.status === 'Under Investigation'
                            ? 'bg-blue-50 text-blue-700 border-blue-300'
                            : 'bg-amber-50 text-amber-700 border-amber-300'
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => openCaseDetails(c)}
                        className="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold text-xs transition flex items-center gap-1 ml-auto"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Manage</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Case Management Dossier Modal */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-300 overflow-hidden my-8 max-h-[90vh] flex flex-col">
            {/* Dossier Header */}
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-800 text-amber-400 flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold font-mono tracking-tight text-amber-400">
                      {selectedCase.trackingId}
                    </h3>
                    <span className="px-2 py-0.5 bg-slate-800 text-slate-300 text-[10px] font-bold rounded">
                      PIN: {selectedCase.pin}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Lodged: {new Date(selectedCase.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintDossier}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition no-print"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Dossier</span>
                </button>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Dossier Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
              {/* Complainant Particulars */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center justify-between">
                  <span>Complainant Particulars</span>
                  {selectedCase.isAnonymous ? (
                    <span className="text-amber-700 font-bold bg-amber-100 px-2 py-0.5 rounded text-[10px]">
                      Anonymous (No student record stored)
                    </span>
                  ) : (
                    <span className="text-blue-700 font-bold bg-blue-100 px-2 py-0.5 rounded text-[10px]">
                      Confidential Student Seal
                    </span>
                  )}
                </div>

                {!selectedCase.isAnonymous ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
                    <div>
                      <span className="text-slate-400 block">Name:</span>
                      <strong className="text-slate-900">{selectedCase.complainant?.fullName}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Roll No:</span>
                      <strong className="text-slate-900 font-mono">{selectedCase.complainant?.rollNumber}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Branch & Year:</span>
                      <span className="text-slate-800">{selectedCase.complainant?.department} ({selectedCase.complainant?.year})</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Phone & Email:</span>
                      <span className="text-slate-800">{selectedCase.complainant?.phone} | {selectedCase.complainant?.email}</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-slate-600">
                    Residence type: <strong>{selectedCase.complainant?.residenceType || 'Not specified'}</strong>
                  </div>
                )}
              </div>

              {/* Incident Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-400 block">Incident Date & Time:</span>
                  <strong className="text-slate-800">{selectedCase.incident.date} at {selectedCase.incident.time}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Exact Location:</span>
                  <strong className="text-slate-800">{selectedCase.incident.exactLocation}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Category:</span>
                  <strong className="text-slate-800">{selectedCase.incident.category}</strong>
                </div>
              </div>

              {/* Accused & Witnesses */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-red-50/60 rounded-xl border border-red-200">
                  <span className="text-red-900 font-bold block mb-1">Accused Particulars:</span>
                  <p className="text-slate-800">{selectedCase.incident.accusedDetails || 'Not specified'}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-700 font-bold block mb-1">Reported Witnesses:</span>
                  <p className="text-slate-800">{selectedCase.incident.witnesses || 'None specified'}</p>
                </div>
              </div>

              {/* Narrative */}
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Complete Narrative
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-800 leading-relaxed">
                  "{selectedCase.incident.description}"
                </div>
              </div>

              {/* Attached Evidence files */}
              {selectedCase.incident.attachments && selectedCase.incident.attachments.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                    Uploaded Evidence Files ({selectedCase.incident.attachments.length})
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedCase.incident.attachments.map((file, fIdx) => (
                      <a
                        key={fIdx}
                        href={file.url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-2 bg-blue-50 text-blue-900 border border-blue-200 rounded-xl text-xs font-semibold hover:bg-blue-100 transition flex items-center gap-1.5"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{file.originalName}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Committee Management Form */}
              <form onSubmit={handleUpdateCase} className="p-5 bg-blue-50/50 rounded-2xl border-2 border-blue-200 space-y-4">
                <div className="text-xs font-bold text-blue-950 uppercase tracking-wider flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-800" />
                  Anti-Ragging Squad Action & Investigation Controls
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Case Status:
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      className="w-full text-xs font-bold border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Under Investigation">Under Investigation</option>
                      <option value="Disciplinary Hearing">Disciplinary Hearing Convened</option>
                      <option value="Resolved">Action Taken / Resolved</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Priority Level:
                    </label>
                    <select
                      value={editPriority}
                      onChange={(e) => setEditPriority(e.target.value)}
                      className="w-full text-xs font-bold border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High (Immediate Action)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Assign Lead Squad Officer:
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Chief Warden / Dean / HOD Aero"
                      value={editAssignedTo}
                      onChange={(e) => setEditAssignedTo(e.target.value)}
                      className="w-full text-xs border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    >
                    </input>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Public Update for Student Tracker (Visible to Complainant):
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Disciplinary board met. Accused identified from CCTV. Parents summoned."
                    value={publicNote}
                    onChange={(e) => setPublicNote(e.target.value)}
                    className="w-full text-xs border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Confidential Proctorial Notes (Internal Records):
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Record meeting minutes, CCTV camera numbers, statements, and disciplinary orders..."
                    value={internalNote}
                    onChange={(e) => setInternalNote(e.target.value)}
                    className="w-full text-xs border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  ></textarea>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCase(null)}
                    className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isUpdating}
                    className="px-6 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold shadow flex items-center gap-1.5 transition"
                  >
                    {isUpdating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle className="w-3.5 h-3.5" />}
                    <span>{isUpdating ? 'Saving...' : 'Save & Broadcast Update'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
