
import React, { useState, useEffect } from 'react';
import HomeView from './views/HomeView';
import BookingView from './views/BookingView';
import VendorDashboardView from './views/VendorDashboardView';
import ProfileView from './views/ProfileView';
import AuthView from './views/AuthView';
import Navigation from './components/Navigation';
import { VENDORS } from './constants';
import { Vendor } from './types';
import { getSmartRecommendation } from './services/geminiService';

interface UserData {
  name: string;
  email: string;
  avatar: string;
}

const App: React.FC = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedVendorId, setSelectedVendorId] = useState<string | null>(null);
  const [isVendorMode, setIsVendorMode] = useState(false);
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [showAiTip, setShowAiTip] = useState(false);

  const selectedVendor = VENDORS.find(v => v.id === selectedVendorId);

  useEffect(() => {
    if (user && activeTab === 'home') {
      const fetchTip = async () => {
        const tip = await getSmartRecommendation("User " + user.name + " is browsing services in Bengaluru.");
        setAiTip(tip);
        setTimeout(() => setShowAiTip(true), 3000);
      };
      fetchTip();
    }
  }, [user, activeTab]);

  const handleLogin = (userData: UserData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('home');
    setIsVendorMode(false);
  };

  const handleVendorSelect = (id: string) => {
    setSelectedVendorId(id);
    setActiveTab('booking_detail');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSelectedVendorId(null);
  };

  const toggleMode = () => {
    setIsVendorMode(!isVendorMode);
    setActiveTab(isVendorMode ? 'home' : 'dashboard');
  };

  if (!user) {
    return <AuthView onLogin={handleLogin} />;
  }

  const renderContent = () => {
    if (activeTab === 'profile') {
      return (
        <ProfileView 
          user={user} 
          isVendor={isVendorMode} 
          onToggleMode={toggleMode} 
          onLogout={handleLogout} 
        />
      );
    }

    if (isVendorMode) {
      return <VendorDashboardView />;
    }

    switch (activeTab) {
      case 'home':
        return <HomeView onSelectVendor={handleVendorSelect} user={user} />;
      case 'booking_detail':
        return selectedVendor ? (
          <BookingView 
            vendor={selectedVendor} 
            onBack={() => {
              setSelectedVendorId(null);
              setActiveTab('home');
            }} 
            onConfirm={() => {
              setSelectedVendorId(null);
              setActiveTab('bookings');
              setShowAiTip(false);
            }}
          />
        ) : <HomeView onSelectVendor={handleVendorSelect} user={user} />;
      case 'bookings':
        return (
          <div className="p-6 text-center mt-20">
            <span className="material-symbols-outlined text-6xl text-primary mb-4">check_circle</span>
            <h2 className="text-2xl font-bold">Your Bookings</h2>
            <p className="text-slate-400 mt-2">You have 1 active service scheduled.</p>
            <div className="mt-8 bg-card-dark p-4 rounded-xl border border-border-dark text-left">
              <p className="font-bold">Latest Booking</p>
              <p className="text-sm text-slate-400">Status: Escrow Funded</p>
              <p className="text-xs text-primary mt-2">Professional: Reliable Drivers Ltd.</p>
            </div>
          </div>
        );
      case 'wallet':
        return (
          <div className="p-6 mt-20">
            <h2 className="text-2xl font-black">Escrow Wallet</h2>
            <div className="mt-6 bg-gradient-to-br from-primary to-accent-blue p-6 rounded-2xl text-background-dark shadow-xl">
              <p className="font-bold opacity-80">Total Balance</p>
              <h3 className="text-4xl font-black mt-1">$450.00</h3>
              <div className="mt-6 flex gap-3">
                <button className="flex-1 bg-white/20 backdrop-blur-md py-2 rounded-lg font-bold">Add Funds</button>
                <button className="flex-1 bg-background-dark text-white py-2 rounded-lg font-bold">Withdraw</button>
              </div>
            </div>
          </div>
        )
      default:
        return <HomeView onSelectVendor={handleVendorSelect} user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-white pb-24 transition-colors">
      {renderContent()}

      {showAiTip && activeTab === 'home' && aiTip && (
        <div className="fixed bottom-32 left-4 right-4 z-50 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-primary text-background-dark p-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/20">
            <span className="material-symbols-outlined font-bold">auto_awesome</span>
            <div className="flex-1">
              <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">AI Recommendation</p>
              <p className="text-xs font-bold leading-tight">{aiTip}</p>
            </div>
            <button onClick={() => setShowAiTip(false)} className="text-background-dark/60 hover:text-background-dark">
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      )}

      {activeTab !== 'booking_detail' && (
        <Navigation 
          activeTab={activeTab} 
          onTabChange={handleTabChange} 
          isVendor={isVendorMode}
        />
      )}
    </div>
  );
};

export default App;
