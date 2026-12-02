import React, { useState } from 'react';
import { Scale, AlertTriangle, ExternalLink, CheckCircle2, FileText, Download, BookOpen, ShieldAlert } from 'lucide-react';

export default function Guidelines() {
  const [activeSection, setActiveSection] = useState('penalties');

  const penalties = [
    {
      level: 'Institutional Disciplinary Action',
      punishments: [
        'Suspension from attending classes and academic privileges.',
        'Withholding/withdrawing scholarship/fellowship and other benefits.',
        'Debarring from appearing in any test/examination or other evaluation process.',
        'Withholding results and placement drive interview opportunities.',
        'Debarring from representing the institution in any regional, national or international meet, tournament, or youth festival.',
        'Suspension / permanent expulsion from the college hostels.',
        'Cancellation of admission and rustication from the institution for periods ranging from one to four semesters.',
        'Expulsion from the institution and consequent debarring from admission to any other higher educational institution.',
      ],
    },
    {
      level: 'Criminal & Legal Penalties (Telangana Act 26 of 1997 & BNS)',
      punishments: [
        'Ragging within or outside any educational institution is strictly prohibited and made a Cognizable Offence.',
        'Teasing, embarrassing, or humiliating: Imprisonment up to 6 months or fine up to ₹1,000 or both.',
        'Assaulting, using criminal force, or causing hurt: Imprisonment up to 1 year or fine up to ₹2,000 or both.',
        'Wrongfully restraining, confining, or causing grievous hurt: Imprisonment up to 2 years or fine up to ₹5,000 or both.',
        'Extortion or causing death or abetting suicide: Imprisonment up to 5 to 10 years and fine up to ₹2,50,000.',
        'Dismissal and bar from public employment: A student convicted of an offence under Section 4 shall be dismissed from the institution and disqualified from government services.',
      ],
    },
  ];

  const undertakingSteps = [
    {
      step: 1,
      title: 'Open Official UGC Anti-Ragging Portal',
      desc: 'Visit www.antiragging.in or www.amanmovement.org. Click on the "Fill Online Undertaking / Affidavit" button.',
      link: 'https://www.antiragging.in/affidavit_registration_frame.php',
    },
    {
      step: 2,
      title: 'Fill College / University Details',
      desc: 'State: Telangana | District: Medchal-Malkajgiri | College: Institute of Aeronautical Engineering (Autonomous) | AISHE Code: C-19760 | Principal: Dr. L V Narasimha Prasad.',
    },
    {
      step: 3,
      title: 'Provide Student & Parent Specifics',
      desc: 'Enter your Roll Number, Branch/Specialization, Year of Study, Emergency Parent Contact Phone, and permanent address.',
    },
    {
      step: 4,
      title: 'Receive Reference ID & Download Signed PDF',
      desc: 'Upon successful submission, you will receive a unique UGC Anti-Ragging Reference Number via email. Submit this undertaking ID to your respective Department HOD.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-xs font-bold uppercase tracking-wider">
          <Scale className="w-3.5 h-3.5 text-blue-700" /> Statutory Legal Framework
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
          Regulations, Penalties & Undertaking
        </h2>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
          Ragging is recognized as a grave violation of human dignity. Read the statutory provisions under UGC Regulations 2009 and complete your mandatory annual undertaking.
        </p>
      </div>

      {/* Nav Switcher */}
      <div className="flex justify-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveSection('penalties')}
          className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeSection === 'penalties'
              ? 'bg-blue-900 text-white shadow'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          Statutory Penalties & Law
        </button>
        <button
          onClick={() => setActiveSection('undertaking')}
          className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeSection === 'undertaking'
              ? 'bg-blue-900 text-white shadow'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          Mandatory Online Undertaking (UGC)
        </button>
        <button
          onClick={() => setActiveSection('faq')}
          className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeSection === 'faq'
              ? 'bg-blue-900 text-white shadow'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          Frequently Asked Questions
        </button>
      </div>

      {/* Section 1: Penalties */}
      {activeSection === 'penalties' && (
        <div className="space-y-6">
          <div className="p-4 bg-red-50 border-l-4 border-red-600 rounded-r-xl text-xs sm:text-sm text-red-900 flex items-start gap-3">
            <ShieldAlert className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold block mb-1">Warning to All Students:</strong>
              Any senior or student found abetting or directly involved in ragging will face instant police FIR registration, confiscation of hostel accommodation, and expulsion without prior notice.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {penalties.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4"
              >
                <h4 className="text-base font-bold text-slate-900 font-heading border-b border-slate-100 pb-2">
                  {item.level}
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                  {item.punishments.map((p, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0 mt-1.5"></span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Download Official Circulars */}
          <div className="p-6 bg-slate-900 text-white rounded-2xl flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-bold font-heading text-amber-400">
                Official UGC & Supreme Court Gazettes
              </h4>
              <p className="text-xs text-slate-300">
                Download the official gazette notifications and institutional policy guidelines.
              </p>
            </div>
            <div className="flex gap-2">
              <a
                href="https://www.antiragging.in/assets/pdf/annexure/Annexure-I.pdf"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-slate-700"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>UGC Regulations PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Section 2: Undertaking Guide */}
      {activeSection === 'undertaking' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 font-heading">
                Step-by-Step Guide to Filling the Online Undertaking
              </h3>
              <p className="text-xs text-slate-600">
                As per Supreme Court directives, every B.Tech, M.Tech, and MBA student and their parent must submit an annual online undertaking.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {undertakingSteps.map((step) => (
                <div key={step.step} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="w-7 h-7 rounded-full bg-blue-900 text-white text-xs font-bold flex items-center justify-center">
                    {step.step}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                  {step.link && (
                    <a
                      href={step.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline pt-1"
                    >
                      <span>Open Registration Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* IARE Quick Reference Info for Form */}
            <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-2">
              <strong className="block text-sm font-bold text-amber-950">
                IARE Institutional Details for Undertaking Form:
              </strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div>• Institution: <strong>Institute of Aeronautical Engineering</strong></div>
                <div>• College Type: <strong>Autonomous Engineering College</strong></div>
                <div>• AISHE Code: <strong>C-19760</strong></div>
                <div>• Affiliated University: <strong>JNTUH Hyderabad</strong></div>
                <div>• Principal: <strong>Dr. L V Narasimha Prasad</strong></div>
                <div>• Police Station: <strong>Dundigal Police Station (040-23468355)</strong></div>
              </div>
            </div>

            <div className="text-center pt-2">
              <a
                href="https://www.antiragging.in/affidavit_registration_frame.php"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm rounded-xl shadow transition"
              >
                <span>Proceed to antiragging.in Undertaking Portal</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Section 3: FAQ */}
      {activeSection === 'faq' && (
        <div className="space-y-4">
          {[
            {
              q: 'Can I lodge a complaint completely anonymously without my name being revealed?',
              a: 'Yes! The portal features a 100% Anonymous Mode where neither your name nor roll number is recorded. You receive a unique Tracking ID and PIN to monitor progress and submit updates securely.',
            },
            {
              q: 'What happens immediately after an incident is reported?',
              a: 'The Quick Response Squad triages the grievance within 2 hours. Campus CCTV footage is preserved, patrol officers are dispatched if the incident is in progress, and the Proctorial Board convenes a formal hearing within 24 hours.',
            },
            {
              q: 'Is ragging in college buses or outside campus premises covered?',
              a: 'Yes. The Supreme Court directives explicitly cover any incident occurring inside the campus, in college transit buses, at bus stops, private hostels, food joints, or on digital media platforms like WhatsApp and Instagram.',
            },
            {
              q: 'Will the college protect me from retaliation by the accused seniors?',
              a: 'Absolutely. The college provides security escorts, changes hostel rooms/wings if needed, and issues severe warnings to the perpetrators. Any attempt at intimidation leads to immediate police arrest and rustication.',
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-200 space-y-2">
              <h4 className="text-sm font-bold text-slate-900 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item.q}</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed pl-6">{item.a}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
