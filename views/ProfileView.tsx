
import React from 'react';
import Logo from '../components/Logo';

interface ProfileViewProps {
  user: { name: string; email: string; avatar: string };
  isVendor: boolean;
  onToggleMode: () => void;
  onLogout: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, isVendor, onToggleMode, onLogout }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-32">
      {/* Header */}
      <div className="p-6 pt-12 text-center border-b border-white/5 bg-card-dark/30">
        <div className="relative inline-block mb-4">
          <Logo size={50} className="mx-auto opacity-50 absolute -top-8 left-1/2 -translate-x-1/2" />
          <div className="size-24 rounded-full border-4 border-primary p-1 overflow-hidden mx-auto shadow-2xl shadow-primary/20 relative z-10">
            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="absolute bottom-0 right-0 size-8 bg-primary rounded-full flex items-center justify-center border-4 border-background-dark z-20">
            <span className="material-symbols-outlined text-background-dark text-lg font-bold">edit</span>
          </div>
        </div>
        <h2 className="text-2xl font-black text-white">{user.name}</h2>
        <p className="text-slate-400 font-medium">{user.email}</p>
        
        <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <span className="size-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-[10px] font-black uppercase tracking-widest text-primary">
            {isVendor ? 'Vendor Account' : 'Customer Account'}
          </span>
        </div>
      </div>

      <main className="p-4 space-y-6">
        {/* Mode Switcher */}
        <section className="bg-card-dark border border-border-dark rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Switch Role</h3>
              <p className="text-xs text-slate-400">Change between buying and selling</p>
            </div>
            <button 
              onClick={onToggleMode}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${isVendor ? 'bg-primary' : 'bg-slate-700'}`}
            >
              <div className={`absolute top-1 left-1 size-6 bg-white rounded-full transition-transform duration-300 shadow-lg ${isVendor ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>
          <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl">
            <p className="text-[10px] text-primary font-bold uppercase tracking-tight leading-relaxed">
              {isVendor 
                ? "You are currently managing your business. Switch to Customer to book services for yourself."
                : "Looking to earn? Switch to Vendor mode to list your services and manage bookings."}
            </p>
          </div>
        </section>

        {/* Menu Items */}
        <section className="space-y-2">
          {[
            { icon: 'payments', label: 'Payment Methods', detail: 'Visa •••• 4242' },
            { icon: 'notifications', label: 'Notifications', detail: 'All active' },
            { icon: 'security', label: 'Security & Privacy', detail: '2FA Enabled' },
            { icon: 'help', label: 'Support Center', detail: '' },
          ].map((item, idx) => (
            <button key={idx} className="w-full flex items-center justify-between p-4 bg-card-dark/50 border border-white/5 rounded-xl active:bg-white/5 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 group-active:text-primary transition-colors">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-white">{item.label}</p>
                  {item.detail && <p className="text-[10px] text-slate-500 font-medium">{item.detail}</p>}
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-600 text-lg">chevron_right</span>
            </button>
          ))}
        </section>

        {/* Logout */}
        <button 
          onClick={onLogout}
          className="w-full h-14 rounded-xl border border-red-500/20 text-red-500 font-bold flex items-center justify-center gap-2 hover:bg-red-500/10 transition-colors mt-8"
        >
          <span className="material-symbols-outlined">logout</span>
          <span>Logout Account</span>
        </button>

        <div className="flex flex-col items-center gap-2 mt-8 opacity-30">
          <Logo size={30} />
          <p className="text-center text-[10px] text-slate-600 font-bold uppercase tracking-widest">
            Udaan Version 1.2.0 • Build 8492
          </p>
        </div>
      </main>
    </div>
  );
};

export default ProfileView;
