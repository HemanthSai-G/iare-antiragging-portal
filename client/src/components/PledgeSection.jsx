import React, { useState } from 'react';
import { Award, ShieldCheck, CheckCircle2, Printer, Sparkles, User, Hash, BookOpen } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PledgeSection() {
  const [studentName, setStudentName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [pledged, setPledged] = useState(false);
  const [certificateData, setCertificateData] = useState(null);

  const handlePledgeSubmit = (e) => {
    e.preventDefault();
    if (!studentName.trim() || !rollNumber.trim()) {
      alert('Please fill your name and roll number.');
      return;
    }

    const cert = {
      name: studentName.trim(),
      rollNumber: rollNumber.trim().toUpperCase(),
      department,
      serial: `IARE-PLEDGE-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-IN', { dateStyle: 'long' }),
    };

    setCertificateData(cert);
    setPledged(true);
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-bold uppercase tracking-wider">
          <Award className="w-3.5 h-3.5 text-amber-700" /> Student Integrity Movement
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
          Take the Anti-Ragging Pledge
        </h2>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
          Join over 5,000 IARE students who have pledged to uphold dignity, mutual respect, and zero tolerance on campus. Generate your official e-certificate!
        </p>
      </div>

      {!pledged ? (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md space-y-8">
          <form onSubmit={handlePledgeSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-blue-600" /> Student Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vishal Sharma"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Hash className="w-3.5 h-3.5 text-blue-600" /> Roll Number / HT No. *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 24951A05XX"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none uppercase"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-blue-600" /> Department *
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full text-sm border border-slate-300 rounded-xl p-2.5 bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                >
                  <option value="Computer Science & Engineering">CSE</option>
                  <option value="CSE (AI & ML)">CSE (AI & ML)</option>
                  <option value="CSE (Data Science)">CSE (Data Science)</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Aeronautical Engineering">Aeronautical Engineering</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Electronics & Communication (ECE)">ECE</option>
                  <option value="Electrical & Electronics (EEE)">EEE</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="MBA">MBA</option>
                </select>
              </div>
            </div>

            {/* Solemn Undertaking Clauses */}
            <div className="p-5 bg-amber-50/60 rounded-2xl border border-amber-200 space-y-3">
              <div className="text-xs font-bold text-amber-900 uppercase tracking-wide">
                Solemn Anti-Ragging Affirmations:
              </div>
              <div className="space-y-2 text-xs text-slate-700">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" required defaultChecked className="mt-0.5 rounded text-amber-600 focus:ring-amber-500" />
                  <span>I pledge that I will never participate in, abet, or encourage any act of ragging, bullying, or harassment on or off campus.</span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" required defaultChecked className="mt-0.5 rounded text-amber-600 focus:ring-amber-500" />
                  <span>I will welcome first-year students with warmth, empathy, and collegiate mentorship to foster an inspiring academic atmosphere.</span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" required defaultChecked className="mt-0.5 rounded text-amber-600 focus:ring-amber-500" />
                  <span>If I witness any form of intimidation or misconduct, I will immediately report it to the Anti-Ragging Cell or Flying Squad.</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 px-6 bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-bold rounded-2xl shadow-lg hover:shadow-amber-500/30 transition-all flex items-center justify-center gap-2 text-base active:scale-[0.99]"
            >
              <Sparkles className="w-5 h-5" />
              <span>AFFIRM PLEDGE & GENERATE DIGITAL CERTIFICATE</span>
            </button>
          </form>
        </div>
      ) : (
        /* Certificate View */
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
          {/* Printable Certificate Box */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border-8 border-double border-amber-600/40 shadow-2xl space-y-6 text-center relative overflow-hidden">
            {/* Corner Ornamental Accents */}
            <div className="absolute top-3 left-3 w-10 h-10 border-t-2 border-l-2 border-amber-600"></div>
            <div className="absolute top-3 right-3 w-10 h-10 border-t-2 border-r-2 border-amber-600"></div>
            <div className="absolute bottom-3 left-3 w-10 h-10 border-b-2 border-l-2 border-amber-600"></div>
            <div className="absolute bottom-3 right-3 w-10 h-10 border-b-2 border-r-2 border-amber-600"></div>

            {/* Header Badge */}
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-900 tracking-widest uppercase">
                <ShieldCheck className="w-4 h-4 text-amber-500" /> Institute of Aeronautical Engineering
              </div>
              <p className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase">
                (Autonomous | NAAC 'A++' Grade | Affiliated to JNTUH)
              </p>
            </div>

            <div className="py-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading tracking-wide uppercase">
                Anti-Ragging Ambassador Certificate
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mt-2 rounded-full"></div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 italic">
              This is to solemnly certify that
            </p>

            <div className="space-y-1">
              <div className="text-2xl sm:text-4xl font-extrabold text-blue-950 font-heading underline decoration-amber-400 decoration-2 underline-offset-8">
                {certificateData.name}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 pt-2 font-mono">
                Roll No: {certificateData.rollNumber} | {certificateData.department}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 max-w-xl mx-auto leading-relaxed">
              has solemnly pledged zero tolerance towards ragging, harassment, and intimidation, committing to champion human dignity, fraternal support, and an inclusive campus culture at <strong>IARE Dundigal</strong>.
            </p>

            {/* Signatures & Serial */}
            <div className="pt-8 border-t border-slate-200 grid grid-cols-3 gap-4 items-end text-xs">
              <div className="text-left">
                <div className="font-mono text-[10px] text-slate-400">CERTIFICATE NO:</div>
                <div className="font-mono font-bold text-slate-800 text-[11px]">{certificateData.serial}</div>
                <div className="text-[10px] text-slate-500">{certificateData.date}</div>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-1 border border-amber-300">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div className="text-[10px] font-bold text-amber-900 uppercase">IARE VERIFIED</div>
              </div>

              <div className="text-right">
                <div className="font-bold text-slate-900">Dr. L V Narasimha Prasad</div>
                <div className="text-[10px] text-slate-500">Principal & ARC Chairman</div>
                <div className="text-[10px] text-blue-700 font-semibold">IARE Hyderabad</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 no-print">
            <button
              onClick={handlePrint}
              className="px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl shadow flex items-center gap-2 text-sm"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save Certificate as PDF</span>
            </button>
            <button
              onClick={() => setPledged(false)}
              className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm"
            >
              Generate Another Certificate
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
