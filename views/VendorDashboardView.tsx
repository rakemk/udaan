
import React from 'react';
import { DASHBOARD_SCHEDULE } from '../constants';

const VendorDashboardView: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-32">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md px-4 pt-12 pb-4 flex items-center justify-between border-b border-primary/10">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
            <span className="material-symbols-outlined text-primary text-2xl">storefront</span>
          </div>
          <div>
            <h1 className="text-sm font-medium text-primary/70 leading-none">UDAAN OS</h1>
            {/* Fixed: Use className instead of class */}
            <p className="text-lg font-bold leading-tight">Vendor Dashboard</p>
          </div>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </div>

      <main className="p-4 flex flex-col gap-6">
        {/* Earnings Card */}
        <div className="relative overflow-hidden rounded-xl bg-[#1c271f] p-6 shadow-xl border border-primary/20">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="material-symbols-outlined text-8xl text-primary">account_balance_wallet</span>
          </div>
          <div className="relative z-10">
            <p className="text-primary/80 text-sm font-semibold uppercase tracking-wider mb-1">Total Earnings</p>
            <h2 className="text-4xl font-extrabold text-white mb-4">$12,450.00</h2>
            <div className="flex flex-col gap-4 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-xs font-medium">Available for Withdrawal</p>
                  <p className="text-white text-xl font-bold">$3,200.00</p>
                </div>
                <button className="bg-primary hover:bg-primary/90 text-background-dark font-bold py-3 px-6 rounded-lg flex items-center gap-2 transition-transform active:scale-95 shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-lg">payments</span>
                  <span>Withdraw</span>
                </button>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-12 -left-12 size-40 bg-primary/20 blur-[60px] rounded-full"></div>
        </div>

        {/* Schedule */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">Today's Schedule</h3>
            <button className="text-primary text-sm font-semibold">View All</button>
          </div>
          <div className="flex flex-col gap-3">
            {DASHBOARD_SCHEDULE.map(task => (
              <div key={task.id} className="flex items-center gap-4 bg-primary/5 p-4 rounded-xl border border-primary/10">
                <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">{task.icon}</span>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-base">{task.client} - {task.task}</p>
                  <p className="text-slate-400 text-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">schedule</span> {task.time} • {task.location}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tight ${
                    task.status === 'In-Progress' ? 'bg-blue-500/20 text-blue-400' :
                    task.status === 'Upcoming' ? 'bg-slate-500/20 text-slate-400' :
                    'bg-primary/20 text-primary'
                  }`}>
                    {task.status}
                  </span>
                  {task.status === 'In-Progress' && <div className="size-2 rounded-full bg-blue-400 animate-pulse"></div>}
                  {task.status === 'Completed' && <span className="material-symbols-outlined text-primary text-sm">check_circle</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Growth Tips */}
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">trending_up</span>
            Growth Tips
          </h3>
          <div className="bg-gradient-to-br from-primary/20 to-transparent p-[1px] rounded-xl">
            <div className="bg-[#102216] p-5 rounded-xl flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="size-10 shrink-0 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">insights</span>
                </div>
                <div>
                  <p className="font-bold text-primary">High Demand Alert</p>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                    Weekends are seeing <span className="text-primary font-bold">40% higher demand</span> in your area. Open more slots for Saturday to maximize your earnings.
                  </p>
                </div>
              </div>
              <button className="w-full py-2 bg-primary/10 hover:bg-primary/20 text-primary text-sm font-bold rounded-lg border border-primary/20 transition-colors">
                Open More Slots
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/40 p-4 rounded-xl border border-white/5">
            <p className="text-slate-400 text-xs font-medium uppercase mb-1">Bookings (MTD)</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">142</span>
              <span className="text-xs text-primary font-bold">+12%</span>
            </div>
          </div>
          <div className="bg-slate-800/40 p-4 rounded-xl border border-white/5">
            <p className="text-slate-400 text-xs font-medium uppercase mb-1">Rating</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">4.92</span>
              <span className="material-symbols-outlined text-primary text-sm fill-current">star</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VendorDashboardView;