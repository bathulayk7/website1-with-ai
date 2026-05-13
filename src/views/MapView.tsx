import { Search, Mic, Stethoscope, Shield, Truck, SquareActivity, Locate, Share2, Calendar, Navigation } from 'lucide-react';

export const MapView = () => (
  <div className="flex-1 relative overflow-hidden flex flex-col">
    <div className="absolute inset-0 bg-surface-dim">
      <img 
        className="w-full h-full object-cover grayscale-[30%] opacity-80" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsKf4aOjC5i-FSMETjIw883WXD80ZHLxJCR1ryl2XUdkoe27gymgA_gWFQgyS7n783HRok560wB7ktYyq2RDZnZY959Vct5-xH8QahiZ-o6MrEzqwO-GfKf-Ddm-79k1n6whxxej0bqncVGOtpANZlTKfVYLVR7QqdC4OVcwJ8sce8SIYxQnnzCP2LvLxH12OZlTik0Rm_ub0Fh0aGrxN5p0JS1Rw5vC-kAlRaRvomjtREICdfUhw52LeGV0Cg6oKrjt3ML9T62-wB" 
        alt="Map Full" 
      />
      
      <div className="absolute top-[35%] left-[45%]">
        <div className="bg-primary text-white p-3 rounded-full shadow-2xl border-4 border-white animate-bounce">
          <Locate size={24} />
        </div>
      </div>
      <div className="absolute top-[55%] left-[65%]">
        <div className="bg-tertiary text-white p-2.5 rounded-full shadow-xl border-2 border-white hover:scale-110 active:scale-90 transition-all cursor-pointer group">
          <Shield size={20} fill="currentColor" />
          <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 bg-surface p-2.5 rounded-xl shadow-2xl border border-outline-variant opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap">
            <p className="text-xs font-black text-tertiary">Precinct 4 Central</p>
          </div>
        </div>
      </div>
    </div>

    <div className="relative z-10 p-5 space-y-4">
      <div className="space-y-4 max-w-lg mx-auto">
        <h2 className="text-3xl font-black text-on-surface drop-shadow-md">Safety Resources</h2>
        
        <div className="bg-surface-container-lowest/90 backdrop-blur-md rounded-2xl shadow-2xl flex items-center px-5 border border-outline-variant group focus-within:border-primary transition-all">
          <Search size={20} className="text-outline group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search hospitals, police, fire..." 
            className="flex-1 bg-transparent border-none focus:ring-0 py-4 px-3 text-on-surface font-bold placeholder:text-outline"
          />
          <Mic size={20} className="text-outline hover:text-primary cursor-pointer" />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
          {[
            { label: 'Hospitals', icon: Stethoscope, active: true },
            { label: 'Police', icon: Shield, active: false },
            { label: 'Fire', icon: Truck, active: false },
          ].map((chip, i) => (
            <button 
              key={i} 
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full border transition-all whitespace-nowrap shadow-sm active:scale-95 ${
                chip.active 
                  ? 'bg-primary text-on-primary border-primary shadow-primary/20' 
                  : 'bg-surface/90 backdrop-blur-md text-on-surface-variant border-outline-variant'
              }`}
            >
              <chip.icon size={16} fill={chip.active ? "currentColor" : "none"} />
              <span className="font-bold text-sm tracking-tight">{chip.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>

    <div className="mt-auto p-5 pb-32">
       <div className="max-w-lg mx-auto bg-surface-container-lowest/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-outline-variant p-6 space-y-6">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 bg-primary-container text-on-primary-container rounded-lg">
                  <Locate size={16} />
                </div>
                <span className="text-[10px] font-black text-primary uppercase tracking-widest">Nearest Hospital</span>
              </div>
              <h3 className="text-2xl font-black text-on-surface tracking-tight">City General Emergency</h3>
              <p className="text-sm font-bold text-on-surface-variant">1224 Mission Street, Suite 100</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-black text-primary leading-none">0.4 <span className="text-sm font-bold opacity-50 uppercase ml-1">mi</span></p>
              <div className="mt-3 inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
                <Calendar size={12} />
                <span className="text-[10px] font-black uppercase tracking-tighter">4-Min ETA</span>
              </div>
            </div>
          </div>

          <div className="h-px bg-outline-variant/30" />

          <div className="flex items-center justify-around">
            <div className="flex items-center gap-2">
              <Phone size={18} fill="currentColor" />
              <span className="text-sm font-bold text-on-surface">(415) 555-0199</span>
            </div>
            <div className="flex items-center gap-2 text-on-tertiary-fixed-variant">
              <Shield size={18} className="text-primary" />
              <span className="text-sm font-bold">24/7 ER Open</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button className="flex-1 h-14 bg-primary text-white rounded-2xl flex items-center justify-center gap-3 font-black text-base shadow-xl active:scale-[0.97] transition-all">
              <Navigation size={22} fill="currentColor" />
              NAVIGATE
            </button>
            <button className="w-14 h-14 border-2 border-outline-variant rounded-2xl flex items-center justify-center text-primary active:scale-90 transition-all">
              <Share2 size={24} />
            </button>
          </div>
       </div>
    </div>
  </div>
);
