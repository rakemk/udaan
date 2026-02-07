
import React from 'react';

interface NavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isVendor?: boolean;
}

const Navigation: React.FC<NavProps> = ({ activeTab, onTabChange, isVendor = false }) => {
  const tabs = isVendor 
    ? [
        { id: 'dashboard', label: 'Dashboard', icon: 'grid_view' },
        { id: 'calendar', label: 'Calendar', icon: 'calendar_today' },
        { id: 'history', label: 'History', icon: 'receipt_long' },
        { id: 'profile', label: 'Profile', icon: 'person' },
      ]
    : [
        { id: 'home', label: 'Home', icon: 'home' },
        { id: 'bookings', label: 'Bookings', icon: 'receipt_long' },
        { id: 'wallet', label: 'Wallet', icon: 'account_balance_wallet' },
        { id: 'profile', label: 'Profile', icon: 'person' },
      ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-xl border-t border-border-dark px-6 pt-3 pb-8 flex justify-between items-center z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === tab.id ? 'text-primary' : 'text-slate-500'
          }`}
        >
          <span className={`material-symbols-outlined text-2xl ${activeTab === tab.id ? 'fill-1' : ''}`}>
            {tab.icon}
          </span>
          <span className="text-[10px] font-bold">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
