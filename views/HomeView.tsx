
import React, { useState, useMemo } from 'react';
import { VENDORS } from '../constants';
import { ServiceCategory } from '../types';

interface HomeViewProps {
  onSelectVendor: (id: string) => void;
  user: { name: string; avatar: string };
}

const HomeView: React.FC<HomeViewProps> = ({ onSelectVendor, user }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);

  const categories = [
    { label: ServiceCategory.MAIDS, icon: 'cleaning_services' },
    { label: ServiceCategory.DRIVERS, icon: 'local_taxi' },
    { label: ServiceCategory.TURFS, icon: 'sports_cricket' },
    { label: ServiceCategory.TRANSPORTERS, icon: 'local_shipping' }
  ];

  const filteredVendors = useMemo(() => {
    return VENDORS.filter(v => {
      const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            v.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory ? v.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="flex flex-col pb-20">
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-primary/10">
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">location_on</span>
            <div>
              <div className="flex items-center gap-1">
                <h2 className="text-white text-sm font-bold leading-tight">HSR Layout, Bengaluru</h2>
                <span className="material-symbols-outlined text-xs text-primary">expand_more</span>
              </div>
              <p className="text-[10px] text-primary/70 uppercase tracking-widest font-bold">Current Location</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-full bg-card-dark border border-border-dark text-white">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden">
              <img className="w-full h-full object-cover" src={user.avatar} alt={user.name} />
            </div>
          </div>
        </div>
        <div className="px-4 py-3">
          <label className="relative flex items-center w-full group">
            <span className="material-symbols-outlined absolute left-4 text-primary/60 group-focus-within:text-primary transition-colors">search</span>
            <input 
              className="w-full h-12 pl-12 pr-4 bg-card-dark border-border-dark border rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-primary/30 focus:border-primary focus:outline-none transition-all" 
              placeholder="Search for services or vendors" 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </label>
        </div>
      </header>

      <main className="space-y-6 mt-4">
        {/* Categories */}
        <section className="px-4">
          <div className="grid grid-cols-4 gap-3">
            {categories.map(cat => (
              <button 
                key={cat.label} 
                type="button"
                onClick={() => {
                  console.log('Category clicked:', cat.label);
                  setSelectedCategory(selectedCategory === cat.label ? null : cat.label);
                }}
                className="flex flex-col items-center gap-2 group cursor-pointer outline-none relative"
              >
                <div className={`w-full aspect-square flex items-center justify-center rounded-2xl border transition-all duration-300 pointer-events-none ${
                  selectedCategory === cat.label 
                  ? 'bg-primary border-primary scale-110 shadow-lg shadow-primary/40' 
                  : 'bg-card-dark border-border-dark group-hover:border-primary/50'
                }`}>
                  <span className={`material-symbols-outlined text-3xl ${
                    selectedCategory === cat.label ? 'text-background-dark font-bold' : 'text-primary'
                  }`}>{cat.icon}</span>
                </div>
                <span className={`text-[10px] font-bold text-center uppercase tracking-tighter transition-colors ${
                  selectedCategory === cat.label ? 'text-primary' : 'text-slate-400'
                }`}>{cat.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Promo */}
        <section className="px-4">
          <div className="relative w-full h-44 rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
            <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800" alt="Promo" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-5">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-primary text-background-dark text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-tighter">Live Event</span>
              </div>
              <h3 className="text-white text-xl font-extrabold leading-tight mb-3">Join Local Sports League!<br/>Weekend Tournaments</h3>
              <button className="bg-primary text-background-dark font-extrabold text-sm py-2 px-4 rounded-lg w-max flex items-center gap-2 active:scale-95 transition-transform">
                Register Now
                <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* Listings */}
        <section className="space-y-4">
          <div className="px-4 flex items-center justify-between">
            <h2 className="text-xl font-extrabold tracking-tight">
              {selectedCategory ? `${selectedCategory} near you` : 'Verified Near You'}
            </h2>
            {selectedCategory && (
              <button 
                onClick={() => setSelectedCategory(null)}
                className="text-slate-500 text-xs font-bold"
              >Clear Filter</button>
            )}
          </div>

          <div className="px-4 space-y-4">
            {filteredVendors.length > 0 ? filteredVendors.map(vendor => (
              <div 
                key={vendor.id} 
                onClick={() => onSelectVendor(vendor.id)}
                className="bg-card-dark border border-border-dark rounded-2xl p-3 flex gap-4 active:bg-border-dark transition-colors cursor-pointer group"
              >
                <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={vendor.imageUrl} alt={vendor.name} />
                  {vendor.isVerified && (
                    <div className="absolute bottom-1 right-1 bg-white rounded-full p-0.5 flex items-center justify-center">
                      <span className="material-symbols-outlined text-accent-blue text-sm font-bold fill-1">verified</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-between py-1 flex-1">
                  <div>
                    <div className="flex items-start justify-between">
                      <h4 className="font-bold text-white text-base leading-tight">{vendor.name}</h4>
                      <div className="flex items-center gap-1 bg-primary/10 text-primary px-1.5 py-0.5 rounded text-[10px] font-bold">
                        <span className="material-symbols-outlined text-[12px] fill-1">star</span>
                        {vendor.rating}
                      </div>
                    </div>
                    <p className="text-slate-400 text-xs mt-1 line-clamp-1">{vendor.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-1 text-slate-500 text-[11px] font-medium">
                      <span className="material-symbols-outlined text-[14px]">near_me</span>
                      {vendor.distance}
                    </div>
                    <button className="text-primary font-bold text-xs uppercase tracking-wider group-hover:underline">Book Now</button>
                  </div>
                </div>
              </div>
            )) : (
              <div className="text-center py-10">
                <span className="material-symbols-outlined text-4xl text-slate-700">search_off</span>
                <p className="text-slate-500 mt-2 font-bold">No results found for your filter</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <button className="fixed bottom-28 right-4 bg-primary text-background-dark rounded-full p-4 shadow-xl shadow-primary/30 active:scale-90 transition-transform z-40">
        <span className="material-symbols-outlined text-2xl font-bold">map</span>
      </button>
    </div>
  );
};

export default HomeView;
