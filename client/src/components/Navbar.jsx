import React, { useState } from 'react';
import { Shield, AlertCircle, Phone, Menu, X, Lock, Siren } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenSos, adminUser, onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Overview' },
    { id: 'lodge', label: 'Lodge Grievance', highlight: true },
    { id: 'track', label: 'Track Case' },
    { id: 'committee', label: 'Committee & Squad' },
    { id: 'guidelines', label: 'Regulations & Affidavit' },
    { id: 'pledge', label: 'Student Pledge' },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80">
      {/* Top Statutory Hotline Banner */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-bold text-amber-400 bg-amber-400/15 px-2 py-0.5 rounded-md text-[11px] tracking-wider uppercase">
              <AlertCircle className="w-3.5 h-3.5" /> ZERO TOLERANCE
            </span>
            <span className="text-slate-300 hidden md:inline text-[11px]">
              Ragging is a cognizable criminal offence under Telangana Act No. 26 & UGC Regulations 2009.
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium ml-auto">
            <a
              href="tel:18001805522"
              className="text-amber-400 hover:text-amber-300 flex items-center gap-1.5 font-bold transition"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>National Toll-Free: <strong>1800-180-5522</strong></span>
            </a>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <span className="hidden sm:inline text-slate-300 text-[11px]">
              Campus Control: <strong className="text-white">+91 99858 21444</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Institutional Brand */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3.5 text-left focus:outline-none group shrink-0"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-900 to-indigo-950 flex items-center justify-center text-amber-400 shadow-sm group-hover:scale-105 transition-transform border border-blue-800">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight">
                  IARE
                </span>
                <span className="text-xs font-semibold text-slate-400 hidden sm:inline">|</span>
                <span className="text-xs font-bold text-blue-900 tracking-wide uppercase hidden sm:inline">
                  Anti-Ragging Cell
                </span>
              </div>
              <p className="text-[11px] text-slate-600 font-medium">
                Institute of Aeronautical Engineering <span className="text-slate-400 hidden md:inline">• Autonomous • NAAC 'A++'</span>
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-900 text-white shadow-xs'
                      : item.highlight
                      ? 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-300 font-bold'
                      : 'text-slate-600 hover:text-blue-900 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Squad Admin Link */}
            <button
              onClick={() => handleNavClick('admin')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'admin'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Lock className="w-3.5 h-3.5 text-slate-500" />
              <span>{adminUser ? 'Squad Portal' : 'Squad Login'}</span>
            </button>

            {adminUser && (
              <button
                onClick={onLogout}
                className="hidden sm:block text-xs font-medium text-slate-500 hover:text-red-600 px-2 py-1"
                title="Logout"
              >
                Logout
              </button>
            )}

            {/* 24/7 Emergency SOS Button */}
            <button
              onClick={onOpenSos}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-md hover:shadow-red-600/30 transition-all flex items-center gap-2 group active:scale-95"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-300"></span>
              </span>
              <Siren className="w-4 h-4" />
              <span className="tracking-wide uppercase">Emergency SOS</span>
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 xl:hidden focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-1.5 shadow-xl animate-in slide-in-from-top-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-between transition ${
                  isActive
                    ? 'bg-blue-900 text-white'
                    : item.highlight
                    ? 'bg-amber-50 text-amber-900 border border-amber-300'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{item.label}</span>
                {item.highlight && (
                  <span className="text-[10px] bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded">Action</span>
                )}
              </button>
            );
          })}

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              onClick={() => handleNavClick('admin')}
              className="w-full px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 text-slate-500" />
              <span>{adminUser ? 'Proctorial Board / Squad Portal' : 'Anti-Ragging Squad Login'}</span>
            </button>

            {adminUser && (
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full px-4 py-2 text-center text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg"
              >
                Logout Admin Session
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
