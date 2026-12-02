import React, { useState, useEffect } from 'react';
import { 
  Search, ShieldAlert, CheckCircle, Clock, Send, AlertTriangle, 
  MapPin, Calendar, FileText, ChevronRight, MessageSquare, Lock, RefreshCw 
} from 'lucide-react';

export default function ComplaintTracker({ initialTrackingId = '', initialPin = '' }) {
  const [trackingId, setTrackingId] = useState(initialTrackingId);
  const [pin, setPin] = useState(initialPin);
  const [loading, setLoading] = useState(false);
  const [complaint, setComplaint] = useState(null);
  const [error, setError] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [isReplying, setIsReplying] = useState(false);

  // If initial props are passed, automatically track
  useEffect(() => {
    if (initialTrackingId && initialPin) {
      setTrackingId(initialTrackingId);
      setPin(initialPin);
      fetchComplaint(initialTrackingId, initialPin);
    }
  }, [initialTrackingId, initialPin]);

  const fetchComplaint = async (tId = trackingId, pCode = pin) => {
    if (!tId.trim() || !pCode.trim()) {
      setError('Please enter both Tracking ID and 4-digit Security PIN.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/complaints/track/${encodeURIComponent(tId.trim())}?pin=${encodeURIComponent(pCode.trim())}`);
      const data = await res.json();

      if (data.success) {
        setComplaint(data.complaint);
      } else {
        setComplaint(null);
        setError(data.message || 'Unable to find complaint with provided details.');
      }
    } catch (err) {
      console.error(err);
      setError('Error connecting to the tracking server. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchComplaint();
  };

  const handlePostReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    setIsReplying(true);
    try {
      const res = await fetch(`/api/complaints/track/${encodeURIComponent(complaint.trackingId)}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pin,
          message: replyText.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setComplaint((prev) => ({
          ...prev,
          complainantMessages: data.comments,
        }));
        setReplyText('');
      } else {
        alert(data.message || 'Failed to post remark.');
      }
    } catch (err) {
      console.error(err);
      alert('Error posting reply.');
    } finally {
      setIsReplying(false);
    }
  };

  const setDemoPreset = (presetId, presetPin) => {
    setTrackingId(presetId);
    setPin(presetPin);
    fetchComplaint(presetId, presetPin);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Under Investigation':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Disciplinary Hearing':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Pending':
      default:
        return 'bg-amber-100 text-amber-800 border-amber-300';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Tracker Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-xs font-bold uppercase tracking-wider">
          <Search className="w-3.5 h-3.5 text-blue-700" /> Confidential Inquiry Tracker
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
          Track Your Grievance Status
        </h2>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
          Enter your unique Tracking ID and Security PIN received during complaint filing to check investigation progress.
        </p>
      </div>

      {/* Tracker Input Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <form onSubmit={handleSearchSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-7">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tracking ID:
              </label>
              <input
                type="text"
                placeholder="e.g. IARE-ARC-2026-4819"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                className="w-full text-sm font-mono border border-slate-300 rounded-xl p-3 bg-white uppercase focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                4-Digit PIN:
              </label>
              <input
                type="password"
                maxLength={6}
                placeholder="••••"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full text-sm font-mono border border-slate-300 rounded-xl p-3 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none tracking-widest text-center"
              />
            </div>

            <div className="sm:col-span-2 flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold text-sm shadow transition flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                <span>Track</span>
              </button>
            </div>
          </div>

          {/* Quick Demo Test Bar */}
          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="font-semibold text-slate-700">Quick Test Cases:</span>
            <button
              type="button"
              onClick={() => setDemoPreset('IARE-ARC-2026-4819', '3921')}
              className="px-2.5 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg font-medium border border-emerald-200 transition"
            >
              Case 1: Resolved (Hostel)
            </button>
            <button
              type="button"
              onClick={() => setDemoPreset('IARE-ARC-2026-7734', '5128')}
              className="px-2.5 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg font-medium border border-blue-200 transition"
            >
              Case 2: In Progress (Bus)
            </button>
            <button
              type="button"
              onClick={() => setDemoPreset('IARE-ARC-2026-9205', '8412')}
              className="px-2.5 py-1 bg-amber-50 text-amber-800 hover:bg-amber-100 rounded-lg font-medium border border-amber-200 transition"
            >
              Case 3: Pending (Canteen)
            </button>
          </div>
        </form>

        {error && (
          <div className="p-4 bg-red-50 text-red-800 rounded-xl border border-red-200 text-xs sm:text-sm flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Case Details Card (When loaded) */}
      {complaint && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-8 animate-in fade-in duration-300">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono tracking-tight">
                  {complaint.trackingId}
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(complaint.status)}`}>
                  {complaint.status}
                </span>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[11px] font-semibold rounded">
                  {complaint.isAnonymous ? 'Anonymous Grievance' : 'Confidential Student'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Lodged on: {new Date(complaint.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long', timeStyle: 'short' })}
              </p>
            </div>

            <div className="text-right">
              <div className="text-xs text-slate-500 font-medium">Assigned Squad Unit</div>
              <div className="text-xs sm:text-sm font-bold text-slate-800">{complaint.assignedTo}</div>
            </div>
          </div>

          {/* Incident Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs">
            <div>
              <span className="text-slate-500 font-medium block">Category:</span>
              <span className="font-bold text-slate-800">{complaint.incident.category}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium block">Occurrence Location:</span>
              <span className="font-bold text-slate-800">{complaint.incident.exactLocation}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium block">Incident Date & Time:</span>
              <span className="font-bold text-slate-800">{complaint.incident.date} at {complaint.incident.time}</span>
            </div>
          </div>

          {/* Incident Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              Reported Narrative
            </h4>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
              "{complaint.incident.description}"
            </div>
          </div>

          {/* Public Updates from Committee */}
          {complaint.publicUpdates && complaint.publicUpdates.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wide flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-blue-600" /> Official Committee Directives & Notices
              </h4>
              <div className="space-y-2">
                {complaint.publicUpdates.map((update, idx) => (
                  <div key={idx} className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl text-xs sm:text-sm text-blue-950">
                    <div className="text-[10px] text-blue-700 font-semibold mb-1">
                      {new Date(update.date).toLocaleDateString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                    </div>
                    <div>{update.message}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Investigation Milestone Timeline */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-500" /> Inquiry Progress Milestones
            </h4>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {complaint.timeline.map((item, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-blue-900 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                    {idx + 1}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">{item.title}</span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {new Date(item.timestamp).toLocaleDateString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                    <div className="text-[10px] text-slate-400">By: {item.author}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Complainant Confidential Remarks Channel */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-slate-500" /> Secure Message Channel with Inquiry Officer
            </h4>

            {complaint.complainantMessages && complaint.complainantMessages.length > 0 && (
              <div className="space-y-2 mb-4">
                {complaint.complainantMessages.map((msg, i) => (
                  <div key={i} className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-slate-800">
                    <div className="text-[10px] text-amber-800 font-bold mb-0.5 flex justify-between">
                      <span>{msg.sender}</span>
                      <span className="font-normal text-slate-400">{new Date(msg.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <div>{msg.message}</div>
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={handlePostReply} className="flex gap-2">
              <input
                type="text"
                placeholder="Provide additional witnesses, details or ask inquiry officer a question..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="flex-1 text-xs sm:text-sm border border-slate-300 rounded-xl p-3 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
              <button
                type="submit"
                disabled={isReplying || !replyText.trim()}
                className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 disabled:opacity-40 transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </form>
            <p className="text-[11px] text-slate-400">
              * Messages sent here are added to the case dossier for the Chairman and Proctorial Board.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
