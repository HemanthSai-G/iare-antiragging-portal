import React from 'react';
import { Shield, Phone, Mail, MapPin, ExternalLink, AlertOctagon } from 'lucide-react';

export default function Footer({ onNavigate, onOpenSos }) {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-12 pb-8 border-t border-slate-800 text-xs no-print mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Institutional Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-900 flex items-center justify-center text-amber-400 border border-blue-700">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-base text-white tracking-wide block font-heading">
                  IARE HYDERABAD
                </span>
                <span className="text-[10px] text-amber-400 font-semibold tracking-wider uppercase block">
                  Autonomous | NAAC 'A++' Grade
                </span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-[11px]">
              Institute of Aeronautical Engineering is committed to providing a safe, egalitarian, and dignified learning environment free from any form of physical or emotional bullying.
            </p>

            <div className="pt-1">
              <button
                onClick={onOpenSos}
                className="px-3.5 py-2 bg-red-600/90 hover:bg-red-600 text-white rounded-lg font-bold text-[11px] flex items-center gap-1.5 transition"
              >
                <AlertOctagon className="w-3.5 h-3.5" />
                <span>24x7 Campus SOS Dispatch</span>
              </button>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm font-heading uppercase tracking-wider">
              Portal Navigation
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => onNavigate('lodge')} className="hover:text-amber-400 transition">
                  Lodge Grievance (Confidential / Anonymous)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('track')} className="hover:text-amber-400 transition">
                  Track Existing Case by PIN
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('committee')} className="hover:text-amber-400 transition">
                  Anti-Ragging Committee Directory
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('guidelines')} className="hover:text-amber-400 transition">
                  Statutory Penalties & UGC Undertaking
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('pledge')} className="hover:text-amber-400 transition">
                  Student Anti-Ragging Pledge
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admin')} className="hover:text-amber-400 transition">
                  Proctorial Board / Squad Login
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Statutory & National Helplines */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm font-heading uppercase tracking-wider">
              Statutory Helplines
            </h4>
            <ul className="space-y-2 text-slate-400 text-[11px]">
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-200 block">National UGC 24x7 Helpline:</strong>
                  <a href="tel:18001805522" className="text-amber-400 hover:underline">1800-180-5522 (Toll Free)</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-200 block">IARE Campus Control Room:</strong>
                  <a href="tel:+919985821444" className="text-slate-200 hover:underline">+91 99858 21444</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-200 block">UGC Redressal Email:</strong>
                  <a href="mailto:helpline@antiragging.in" className="text-slate-300 hover:underline">helpline@antiragging.in</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Campus Address & Police Jurisdiction */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm font-heading uppercase tracking-wider">
              Campus & Jurisdiction
            </h4>
            <div className="text-slate-400 space-y-2 text-[11px]">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                <span>
                  Dundigal, Gandimaisamma Mandal, Medchal-Malkajgiri District, Hyderabad - 500043, Telangana, India.
                </span>
              </div>
              <div className="pt-2 border-t border-slate-900 text-slate-500">
                Jurisdictional Police Station: <strong className="text-slate-300">Dundigal PS (Cyberabad Police)</strong>. Phone: 040-23468355 / 112.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-wrap items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} Institute of Aeronautical Engineering (Autonomous). Anti-Ragging Management & Redressal System.
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.antiragging.in" target="_blank" rel="noreferrer" className="hover:text-slate-300 flex items-center gap-1">
              <span>National Anti-Ragging Portal</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <a href="https://www.iare.ac.in" target="_blank" rel="noreferrer" className="hover:text-slate-300 flex items-center gap-1">
              <span>IARE Official Website</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
