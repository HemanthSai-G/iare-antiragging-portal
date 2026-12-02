import React, { useState, useEffect } from 'react';
import { Users, Phone, Mail, MapPin, Shield, Search, Clock, Siren } from 'lucide-react';

export default function CommitteeDir() {
  const [data, setData] = useState({
    institution: {},
    emergencyHotlines: [],
    committeeMembers: [],
    antiRaggingSquads: [],
  });
  const [activeTab, setActiveTab] = useState('committee');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/committee')
      .then((res) => res.json())
      .then((resData) => {
        if (resData.success) {
          setData(resData.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filteredMembers = data.committeeMembers.filter(
    (m) =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Directory Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-xs font-bold uppercase tracking-wider">
          <Users className="w-3.5 h-3.5 text-blue-700" /> Proctorial Vigilance Network
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
          Anti-Ragging Committee & Squads
        </h2>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
          In compliance with UGC Directives, IARE maintains an Apex Anti-Ragging Committee, 24/7 Flying Squads, and direct tie-ups with Cyberabad Police to maintain campus sanctity.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveTab('committee')}
          className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'committee'
              ? 'bg-blue-900 text-white shadow'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          Apex Committee Members ({data.committeeMembers.length})
        </button>

        <button
          onClick={() => setActiveTab('squads')}
          className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'squads'
              ? 'bg-blue-900 text-white shadow'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          Flying Squad Patrols ({data.antiRaggingSquads.length} Zones)
        </button>

        <button
          onClick={() => setActiveTab('hotlines')}
          className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'hotlines'
              ? 'bg-red-600 text-white shadow'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          Emergency Contacts & Police Network
        </button>
      </div>

      {/* Tab 1: Committee Members */}
      {activeTab === 'committee' && (
        <div className="space-y-6">
          {/* Search Box */}
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search faculty, police representative or warden..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base font-heading">
                        {member.name}
                      </h4>
                      <p className="text-xs text-blue-700 font-semibold">{member.designation}</p>
                    </div>
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-[10px] font-bold tracking-wide shrink-0">
                      {member.role}
                    </span>
                  </div>

                  <div className="pt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{member.office}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <a
                    href={`tel:${member.phone.replace(/\s+/g, '')}`}
                    className="px-3 py-1.5 bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-blue-900 rounded-lg font-semibold flex items-center gap-1.5 border border-slate-200 transition"
                  >
                    <Phone className="w-3 h-3 text-blue-600" />
                    <span>{member.phone}</span>
                  </a>

                  <a
                    href={`mailto:${member.email}`}
                    className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition"
                    title={`Email ${member.email}`}
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Flying Squad Patrols */}
      {activeTab === 'squads' && (
        <div className="space-y-6">
          <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 text-xs text-blue-900 leading-relaxed">
            <strong className="block text-sm font-bold text-blue-950 mb-1">
              About the IARE Anti-Ragging Flying Squads
            </strong>
            Under statutory guidelines, surprise inspections and physical vigilance squads are mandated across all sensitive zones. Squad officers possess the authority to conduct unannounced hostel room inspections, inspect bus fleets, and summon any student for verification.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.antiRaggingSquads.map((sq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-lg transition space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <h4 className="text-base font-bold text-slate-900 font-heading">
                    {sq.zone}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {sq.description}
                  </p>

                  <div className="space-y-1.5 pt-2 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      <span>{sq.timing}</span>
                    </div>
                    <div className="text-[11px] text-slate-500">
                      In-Charge: <strong>{sq.incharge}</strong>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <a
                    href={`tel:${sq.contact.replace(/\s+/g, '')}`}
                    className="w-full py-2 bg-slate-100 hover:bg-blue-900 hover:text-white text-slate-800 rounded-xl font-semibold text-xs transition flex items-center justify-center gap-2"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Squad In-Charge</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Emergency Hotlines & Police Network */}
      {activeTab === 'hotlines' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.emergencyHotlines.map((hl, i) => (
              <div
                key={i}
                className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base font-heading">
                        {hl.name}
                      </h4>
                      <p className="text-xs text-slate-500">{hl.available}</p>
                    </div>
                    <span className="px-2.5 py-1 bg-red-50 text-red-700 text-[10px] font-bold rounded-lg uppercase">
                      {hl.type}
                    </span>
                  </div>

                  <div className="mt-2 text-lg font-extrabold text-red-600 font-mono">
                    {hl.number}
                  </div>
                  {hl.email && (
                    <div className="text-xs text-slate-500 mt-1">
                      Email: <span className="font-mono text-slate-700">{hl.email}</span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex gap-2">
                  <a
                    href={`tel:${hl.number.replace(/\s+/g, '')}`}
                    className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Instant Call</span>
                  </a>
                  {hl.email && (
                    <a
                      href={`mailto:${hl.email}`}
                      className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                    >
                      Email
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-slate-900 text-white rounded-2xl space-y-3">
            <h4 className="text-base font-bold font-heading text-amber-400 flex items-center gap-2">
              <Siren className="w-5 h-5 text-red-400" /> Dundigal Police Station Coordination
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Dundigal Police Station retains direct jurisdictional authority over the IARE campus, surrounding hostel clusters, and outer ring road transit points. Any act of ragging involving physical intimidation or extortion results in automatic non-bailable FIR registration under Telangana Prohibition of Ragging Act.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
