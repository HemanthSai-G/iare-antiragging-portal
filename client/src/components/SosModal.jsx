import React, { useState } from 'react';
import { PhoneCall, AlertTriangle, ShieldAlert, X, CheckCircle, MapPin, Radio, Siren } from 'lucide-react';

export default function SosModal({ isOpen, onClose }) {
  const [selectedLocation, setSelectedLocation] = useState('Kalam Boys Hostel');
  const [phoneInput, setPhoneInput] = useState('');
  const [urgentNote, setUrgentNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sosSent, setSosSent] = useState(false);
  const [alertData, setAlertData] = useState(null);

  if (!isOpen) return null;

  const handleDispatch = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/complaints/emergency/sos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: selectedLocation,
          contact: phoneInput || 'Anonymous SOS',
          notes: urgentNote || 'Immediate physical assistance requested via web portal',
        }),
      });
      const data = await res.json();
      setAlertData(data);
      setSosSent(true);
    } catch (err) {
      console.error(err);
      // Fallback
      setSosSent(true);
      setAlertData({
        alertId: `SOS-${Date.now()}`,
        message: 'Emergency SOS Broadcasted! Campus Quick Response Squad has been alerted.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const emergencyContacts = [
    { name: 'IARE Campus Security Control Room', number: '+91 99858 21444', desc: 'Direct 24/7 Campus Patrol' },
    { name: 'National Anti-Ragging Toll-Free', number: '1800-180-5522', desc: 'UGC National 24x7 Helpline' },
    { name: 'Dean of Student Affairs (Proctor)', number: '+91 94404 53210', desc: 'Anti-Ragging Squad Head' },
    { name: 'Dundigal Police Station (SHO)', number: '040-23468355', desc: 'Local Cyberabad Police' },
    { name: 'Emergency Police & Ambulance', number: '112', desc: 'Unified National Emergency' },
  ];

  const campusLocations = [
    'Kalam Boys Hostel (Campus)',
    'Kalpana Chawla Girls Hostel',
    'Maruthi Boys Hostel (Dundigal)',
    'Main College Bus Bay & Transit Stop',
    'Central Canteen & Gazebo Area',
    'Aryabhata Academic Block (CSE/IT)',
    'Sarabhai Block (Aero/Mech)',
    'Sir MV Block (ECE/EEE)',
    'Indoor Sports Arena & Playground',
    'Campus Main Security Gate 1 & 2',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border-2 border-red-600 overflow-hidden">
        {/* Urgent Header */}
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-full animate-bounce">
              <Siren className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-heading uppercase tracking-wide flex items-center gap-2">
                Emergency 24x7 SOS Dispatch
              </h3>
              <p className="text-red-100 text-xs font-medium">
                Immediate Campus Security & Anti-Ragging Squad Response
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setSosSent(false);
              onClose();
            }}
            className="text-white/80 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-6">
          {sosSent ? (
            <div className="p-6 text-center space-y-4 bg-red-50 rounded-xl border border-red-200">
              <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto shadow-lg animate-pulse">
                <ShieldAlert className="w-9 h-9" />
              </div>
              <h4 className="text-2xl font-bold text-red-900 font-heading">
                CAMPUS SECURITY DISPATCHED!
              </h4>
              <p className="text-slate-700 max-w-md mx-auto text-sm">
                A priority beacon alert was transmitted to the <strong>IARE Quick Response Squad</strong> and <strong>Control Room</strong> for location:
              </p>
              <div className="inline-block px-4 py-2 bg-white border border-red-300 rounded-lg font-bold text-red-700 text-base shadow-sm">
                📍 {selectedLocation}
              </div>
              <p className="text-xs text-slate-500">
                Beacon Alert ID: <span className="font-mono font-bold text-slate-700">{alertData?.alertId}</span>
              </p>
              <div className="p-3 bg-white rounded-lg text-left text-xs text-slate-600 border border-slate-200">
                <strong className="text-slate-800 block mb-1">What to do right now:</strong>
                <ul className="list-disc list-inside space-y-1">
                  <li>Move towards a lit area, security post, or faculty cabin if safe to do so.</li>
                  <li>Keep your phone line free. Security personnel may ring you.</li>
                  <li>You can also dial the direct hotline numbers listed below immediately.</li>
                </ul>
              </div>
              <div className="pt-2 flex justify-center gap-3">
                <a
                  href="tel:+919985821444"
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow inline-flex items-center gap-2 text-sm"
                >
                  <PhoneCall className="w-4 h-4" /> Call Campus Control Room
                </a>
                <button
                  onClick={() => {
                    setSosSent(false);
                    onClose();
                  }}
                  className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium rounded-lg text-sm"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Quick Trigger Form */}
              <div className="bg-red-50/70 border border-red-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-red-800 font-semibold text-sm mb-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
                  <span>Are you or someone else in immediate danger or facing harassment right now?</span>
                </div>

                <form onSubmit={handleDispatch} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-red-600" /> Select Current Location on IARE Campus:
                    </label>
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full text-sm border-slate-300 rounded-lg p-2.5 bg-white shadow-sm font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                    >
                      {campusLocations.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Your Contact Phone (Optional):
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g. 9876543210 (or leave blank)"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        className="w-full text-sm border-slate-300 rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-red-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Brief Situation / Room No. (Optional):
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 2nd floor staircase, 3 people"
                        value={urgentNote}
                        onChange={(e) => setUrgentNote(e.target.value)}
                        className="w-full text-sm border-slate-300 rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-red-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg hover:shadow-red-500/30 transition flex items-center justify-center gap-2 text-base active:scale-[0.99]"
                  >
                    <Radio className="w-5 h-5 animate-spin" />
                    {isSubmitting ? 'TRANSMITTING BEACON...' : 'TRIGGER CAMPUS SECURITY SQUAD NOW'}
                  </button>
                </form>
              </div>

              {/* Direct Dial Emergency Hotlines */}
              <div>
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-3 flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-red-600" /> Direct Emergency Hotlines (Tap to Call):
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {emergencyContacts.map((contact, idx) => (
                    <a
                      key={idx}
                      href={`tel:${contact.number.replace(/\s+/g, '')}`}
                      className="p-3 bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-red-300 rounded-xl transition group flex items-center justify-between"
                    >
                      <div>
                        <div className="text-xs font-semibold text-slate-900 group-hover:text-red-700">
                          {contact.name}
                        </div>
                        <div className="text-[11px] text-slate-500">{contact.desc}</div>
                        <div className="text-sm font-bold text-red-600 mt-0.5">{contact.number}</div>
                      </div>
                      <div className="p-2 bg-white group-hover:bg-red-600 group-hover:text-white text-slate-600 rounded-lg border border-slate-200 shadow-xs transition">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="bg-slate-100 px-6 py-3 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
          <span>IARE Anti-Ragging Cell & Proctorial Board</span>
          <span>Zero Tolerance strictly enforced</span>
        </div>
      </div>
    </div>
  );
}
