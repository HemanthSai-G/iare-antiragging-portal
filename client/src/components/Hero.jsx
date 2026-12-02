import React from 'react';
import { 
  ShieldCheck, AlertOctagon, FileText, Search, PhoneCall, 
  Clock, CheckCircle2, ChevronRight, MapPin, Users, Scale 
} from 'lucide-react';

export default function Hero({ onNavigate, onOpenSos }) {
  const stats = [
    { label: 'UGC & AICTE Directives', value: '100%', sub: 'Strict Zero Tolerance Policy' },
    { label: 'Campus Vigilance', value: '24 / 7', sub: 'Hostels, Canteen & Bus Fleet' },
    { label: 'Squad Triage Time', value: '< 2 Hrs', sub: 'Immediate Rapid Response' },
    { label: 'Identity Protection', value: 'Guaranteed', sub: '100% Anonymous Option' },
  ];

  const quickPillars = [
    {
      title: 'Confidential & Anonymous Grievance',
      desc: 'Submit incidents safely. You can lodge reports 100% anonymously with encrypted Tracking ID and PIN, or under confidential student protection.',
      icon: FileText,
      accent: 'amber',
      actionText: 'Lodge a Grievance Now',
      tab: 'lodge',
    },
    {
      title: 'Real-Time Case Tracking',
      desc: 'Enter your Tracking ID and PIN anytime to follow inquiry milestones from initial triage to committee hearing and formal disciplinary action.',
      icon: Search,
      accent: 'blue',
      actionText: 'Track Existing Case',
      tab: 'track',
    },
    {
      title: 'Flying Squad & Night Patrol',
      desc: 'Dedicated proctorial squads active 24/7 across Kalam & Kalpana Chawla Hostels, 65+ college bus routes, and campus academic corridors.',
      icon: ShieldCheck,
      accent: 'emerald',
      actionText: 'View Squad Directory',
      tab: 'committee',
    },
  ];

  return (
    <div className="space-y-16 py-4">
      {/* Expansive Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white shadow-xl border border-blue-900/60">
        {/* Subtle Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative px-6 py-16 sm:px-12 sm:py-20 lg:py-24 max-w-5xl mx-auto text-center space-y-8">
          {/* Institutional Compliance Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold tracking-wider text-amber-300 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span>INSTITUTE OF AERONAUTICAL ENGINEERING (AUTONOMOUS)</span>
            <span className="text-white/30 hidden sm:inline">•</span>
            <span className="text-white/80 hidden sm:inline">NAAC 'A++' Grade</span>
          </div>

          {/* Heading with Elegant Visual Hierarchy */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight text-white leading-tight">
              Zero Tolerance to Ragging
              <span className="block text-2xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-400 bg-clip-text text-transparent mt-2">
                A Safe Campus Where Every Student Soars
              </span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed pt-2">
              IARE strictly enforces anti-ragging mandates in accordance with Supreme Court directives and UGC Regulations 2009. We guarantee absolute confidentiality, neutral inquiry, and immediate assistance.
            </p>
          </div>

          {/* Clean, Non-Congested Primary Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onNavigate('lodge')}
              className="px-7 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg hover:shadow-amber-500/25 transition-all flex items-center gap-2.5 group transform active:scale-95"
            >
              <FileText className="w-5 h-5 text-slate-950" />
              <span>Lodge Grievance Now</span>
              <ChevronRight className="w-4 h-4 text-slate-950/80 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('track')}
              className="px-7 py-4 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-slate-100 hover:text-white font-semibold text-sm sm:text-base border border-slate-700 backdrop-blur-sm transition-all flex items-center gap-2.5 shadow-sm active:scale-95"
            >
              <Search className="w-5 h-5 text-blue-400" />
              <span>Track Complaint Status</span>
            </button>
          </div>

          {/* Statutory Protection Banner */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-300 font-medium">
            <div className="flex items-center gap-2 text-amber-300">
              <AlertOctagon className="w-4 h-4 text-red-400 shrink-0" />
              <span>Telangana Act No. 26 Cognizable Offence</span>
            </div>
            <span className="text-white/20 hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400">National Helpline:</span>
              <a href="tel:18001805522" className="text-white font-bold hover:underline">1800-180-5522</a>
            </div>
            <span className="text-white/20 hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400">Campus Control:</span>
              <a href="tel:+919985821444" className="text-white font-bold hover:underline">+91 99858 21444</a>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((item, idx) => (
          <div
            key={idx}
            className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition text-center space-y-1.5 group"
          >
            <div className="text-2xl sm:text-3xl font-extrabold font-heading text-blue-900 group-hover:text-blue-700 transition">
              {item.value}
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-800">{item.label}</div>
            <div className="text-[11px] text-slate-500">{item.sub}</div>
          </div>
        ))}
      </div>

      {/* Core Feature Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {quickPillars.map((pillar, idx) => {
          const Icon = pillar.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition ${
                    pillar.accent === 'amber'
                      ? 'bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white'
                      : pillar.accent === 'blue'
                      ? 'bg-blue-50 text-blue-700 group-hover:bg-blue-900 group-hover:text-white'
                      : 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-heading">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-6">
                <button
                  onClick={() => onNavigate(pillar.tab)}
                  className={`text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all ${
                    pillar.accent === 'amber'
                      ? 'text-amber-800 hover:text-amber-900'
                      : pillar.accent === 'blue'
                      ? 'text-blue-800 hover:text-blue-900'
                      : 'text-emerald-800 hover:text-emerald-900'
                  }`}
                >
                  <span>{pillar.actionText}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Definition of Ragging & Awareness Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-md border border-slate-800">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/15 text-amber-300 rounded-md text-xs font-bold uppercase tracking-wider">
            Important Awareness
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
              What Constitutes Ragging under UGC Regulations 2009?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Any conduct by words spoken or written, or by an act which causes psychological harm, fear, apprehension, forced labor, financial extortion, or violation of self-respect constitutes ragging under the law.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm text-slate-200 pt-2">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Forced introduction, tasks, or dress codes</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Deprivation of bus seats or canteen intimidation</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Late-night hostel summons or coerced chores</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Cyberbullying via WhatsApp or social media</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
