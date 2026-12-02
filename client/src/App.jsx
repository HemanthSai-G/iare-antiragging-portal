import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SosModal from './components/SosModal';
import Hero from './components/Hero';
import ComplaintForm from './components/ComplaintForm';
import ComplaintTracker from './components/ComplaintTracker';
import CommitteeDir from './components/CommitteeDir';
import Guidelines from './components/Guidelines';
import PledgeSection from './components/PledgeSection';
import AdminDashboard from './components/AdminDashboard';
import { Siren } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isSosOpen, setIsSosOpen] = useState(false);
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = localStorage.getItem('iare_admin_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [trackTarget, setTrackTarget] = useState({ id: '', pin: '' });

  const handleLoginSuccess = (user) => {
    setAdminUser(user);
    localStorage.setItem('iare_admin_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setAdminUser(null);
    localStorage.removeItem('iare_admin_user');
    setActiveTab('home');
  };

  const handleTrackDirectly = (trackingId, pin) => {
    setTrackTarget({ id: trackingId, pin });
    setActiveTab('track');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Refined Institutional Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSos={() => setIsSosOpen(true)}
        adminUser={adminUser}
        onLogout={handleLogout}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {activeTab === 'home' && (
          <Hero
            onNavigate={navigateTo}
            onOpenSos={() => setIsSosOpen(true)}
          />
        )}

        {activeTab === 'lodge' && (
          <ComplaintForm
            onTrackDirectly={handleTrackDirectly}
          />
        )}

        {activeTab === 'track' && (
          <ComplaintTracker
            initialTrackingId={trackTarget.id}
            initialPin={trackTarget.pin}
          />
        )}

        {activeTab === 'committee' && <CommitteeDir />}

        {activeTab === 'guidelines' && <Guidelines />}

        {activeTab === 'pledge' && <PledgeSection />}

        {activeTab === 'admin' && (
          <AdminDashboard
            adminUser={adminUser}
            onLoginSuccess={handleLoginSuccess}
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Refined Floating 24/7 SOS Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40 no-print">
        <button
          onClick={() => setIsSosOpen(true)}
          className="group px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-xl hover:shadow-red-600/40 flex items-center gap-2.5 transition-all transform hover:scale-105 active:scale-95 border-2 border-white"
          title="Emergency 24x7 Campus SOS Dispatch"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-yellow-300"></span>
          </span>
          <Siren className="w-4 h-4" />
          <span className="font-bold text-xs tracking-wider uppercase pr-1">
            24/7 SOS
          </span>
        </button>
      </div>

      {/* Emergency SOS Modal */}
      <SosModal
        isOpen={isSosOpen}
        onClose={() => setIsSosOpen(false)}
      />

      {/* Institutional Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenSos={() => setIsSosOpen(true)}
      />
    </div>
  );
}
