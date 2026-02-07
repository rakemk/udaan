
import React, { useState } from 'react';
import { Vendor, BookingSlot } from '../types';
import { MOCK_SLOTS } from '../constants';

interface BookingViewProps {
  vendor: Vendor;
  onBack: () => void;
  onConfirm: () => void;
}

const BookingView: React.FC<BookingViewProps> = ({ vendor, onBack, onConfirm }) => {
  const [selectedDate, setSelectedDate] = useState<number>(5);
  const [selectedSlot, setSelectedSlot] = useState<string | null>('06:00 AM');

  const morningSlots = MOCK_SLOTS.filter(s => s.period === 'Morning');
  const eveningSlots = MOCK_SLOTS.filter(s => s.period === 'Evening');

  const totalPayable = (vendor.pricePerHour || 45) + 2.50;

  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-32">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-primary/10">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="flex items-center justify-center size-10 rounded-full bg-primary/10 text-primary"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight">Book Service</h1>
        </div>
        <button className="flex items-center justify-center size-10 rounded-full bg-white/5 text-white">
          <span className="material-symbols-outlined">share</span>
        </button>
      </div>

      <main className="flex-1">
        {/* Vendor Info */}
        <div className="p-4">
          <div className="bg-white/5 rounded-xl p-4 flex gap-4 border border-white/10">
            <div className="relative">
              <div 
                className="size-20 rounded-lg bg-center bg-cover border border-white/20" 
                style={{ backgroundImage: `url("${vendor.imageUrl}")` }}
              />
              <div className="absolute -bottom-2 -right-2 bg-primary text-background-dark size-6 rounded-full flex items-center justify-center border-2 border-background-dark">
                <span className="material-symbols-outlined text-[16px] font-bold">verified</span>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="text-xl font-extrabold leading-tight">{vendor.name}</h2>
              <div className="flex items-center gap-1 mt-1">
                <span className="material-symbols-outlined text-primary text-sm fill-1">star</span>
                <span className="text-sm font-semibold">{vendor.rating}</span>
                <span className="text-xs text-slate-400 font-medium">({vendor.reviewsCount} reviews)</span>
              </div>
              <p className="text-primary text-xs font-bold mt-1 uppercase tracking-wider">Certified Provider</p>
            </div>
          </div>
        </div>

        {/* Date Selector */}
        <div className="px-4 py-2 flex items-center justify-between">
          <h3 className="text-lg font-bold">Select Date</h3>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-[10px] font-bold uppercase text-primary/80">Live Availability</span>
          </div>
        </div>

        <div className="px-4 pb-4">
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <button className="text-white/60"><span className="material-symbols-outlined">chevron_left</span></button>
              <p className="font-bold text-sm">October 2023</p>
              <button className="text-white/60"><span className="material-symbols-outlined">chevron_right</span></button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                <div key={d} className="text-[10px] font-bold text-slate-500 pb-2">{d}</div>
              ))}
              {/* Simplifed Grid for demo */}
              {[28, 29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((day, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedDate(day)}
                  className={`h-10 flex items-center justify-center transition-all ${day > 25 ? 'opacity-30' : ''}`}
                >
                  <div className={`size-8 rounded-full flex items-center justify-center font-bold text-xs ${
                    selectedDate === day ? 'bg-primary text-background-dark' : 'text-white'
                  }`}>
                    {day}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Slot Picker */}
        <h3 className="text-lg font-bold px-4 pt-2">Morning Slots</h3>
        <div className="grid grid-cols-3 gap-3 p-4">
          {morningSlots.map(slot => (
            <button 
              key={slot.time}
              disabled={!slot.isAvailable}
              onClick={() => setSelectedSlot(slot.time)}
              className={`py-3 rounded-lg border text-sm font-bold transition-all ${
                !slot.isAvailable 
                  ? 'bg-white/5 border-white/10 text-white/30 line-through cursor-not-allowed'
                  : selectedSlot === slot.time
                    ? 'bg-primary/20 border-primary text-primary'
                    : 'bg-white/5 border-white/10 text-white/90'
              }`}
            >
              {slot.time}
            </button>
          ))}
        </div>

        <h3 className="text-lg font-bold px-4 pt-2">Evening Slots</h3>
        <div className="grid grid-cols-3 gap-3 p-4">
          {eveningSlots.map(slot => (
            <button 
              key={slot.time}
              disabled={!slot.isAvailable}
              onClick={() => setSelectedSlot(slot.time)}
              className={`py-3 rounded-lg border text-sm font-bold transition-all ${
                !slot.isAvailable 
                  ? 'bg-white/5 border-white/10 text-white/30 line-through'
                  : selectedSlot === slot.time
                    ? 'bg-primary/20 border-primary text-primary'
                    : 'bg-white/5 border-white/10 text-white/90'
              }`}
            >
              {slot.time}
            </button>
          ))}
        </div>

        {/* Escrow Summary */}
        <div className="px-4 py-6">
          <div className="bg-primary/5 rounded-xl border border-primary/20 p-5">
            <div className="flex items-center gap-2 mb-4 text-primary">
              <span className="material-symbols-outlined">verified_user</span>
              <span className="text-xs font-bold uppercase tracking-widest">Escrow Protected Booking</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">Hourly Rate</span>
                <span className="font-bold">${vendor.pricePerHour?.toFixed(2) || '45.00'}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-1">
                  <span className="text-slate-400">Escrow Service Fee</span>
                  <span className="material-symbols-outlined text-[14px] text-slate-500">info</span>
                </div>
                <span className="font-bold text-primary">+$2.50</span>
              </div>
              <div className="border-t border-white/10 pt-3 flex justify-between items-center">
                <span className="text-base font-extrabold">Total Payable</span>
                <span className="text-xl font-black text-primary">${totalPayable.toFixed(2)}</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/5">
              <p className="text-[10px] leading-relaxed text-slate-400 text-center italic">
                "Your payment is held securely in escrow. Funds are only released to the vendor after you check in at the venue."
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background-dark border-t border-white/10 z-50">
        <button 
          onClick={onConfirm}
          className="w-full bg-primary hover:bg-primary/90 text-background-dark h-14 rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
        >
          <span className="material-symbols-outlined font-bold">shield</span>
          <span className="text-base font-black uppercase tracking-tight">Confirm & Book via Escrow</span>
        </button>
        <div className="mt-2 text-center">
          <p className="text-[10px] text-slate-500 font-medium">Instant confirmation • Secure checkout</p>
        </div>
      </div>
    </div>
  );
};

export default BookingView;
