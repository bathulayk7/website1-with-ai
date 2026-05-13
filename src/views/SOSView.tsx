import { useState, useRef } from 'react';
import { Shield, Stethoscope, Truck, LocateFixed, Share2 } from 'lucide-react';

export const SOSView = () => {
  const [isSafe, setIsSafe] = useState(true);
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleStartHold = () => {
    setIsHolding(true);
    setHoldProgress(0);
    const startTime = Date.now();
    const duration = 2000;

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min((elapsed / duration) * 100, 100);
      setHoldProgress(progress);
      if (progress >= 100) {
        clearInterval(timerRef.current!);
        window.alert("SOS Triggered! Location shared with emergency services.");
        setIsHolding(false);
        setHoldProgress(0);
      }
    }, 16);
  };

  const handleEndHold = () => {
    setIsHolding(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setHoldProgress(0);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center space-y-8 p-5">
      <div className="w-full max-w-md bg-surface-container rounded-full p-1 flex items-center shadow-sm">
        <button 
          onClick={() => setIsSafe(true)}
          className={`flex-1 py-3 px-6 rounded-full font-bold transition-all duration-300 ${isSafe ? 'bg-primary text-on-primary shadow-md' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
        >
          I AM SAFE
        </button>
        <button 
          onClick={() => setIsSafe(false)}
          className={`flex-1 py-3 px-6 rounded-full font-bold transition-all duration-300 ${!isSafe ? 'bg-tertiary text-on-tertiary shadow-md' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
        >
          NOT SAFE
        </button>
      </div>

      <div className="relative flex items-center justify-center w-full max-w-sm aspect-square py-12">
        <div className="absolute w-72 h-72 rounded-full border-4 border-tertiary-container/30 animate-pulse" />
        <div className="absolute w-80 h-80 rounded-full bg-tertiary-fixed opacity-10 animate-ping" />
        
        <button 
          onMouseDown={handleStartHold}
          onMouseUp={handleEndHold}
          onMouseLeave={handleEndHold}
          onTouchStart={handleStartHold}
          onTouchEnd={handleEndHold}
          className="relative z-10 w-64 h-64 bg-tertiary rounded-full shadow-[0_20px_50px_rgba(122,0,6,0.3)] active:scale-95 transition-all flex flex-col items-center justify-center border-8 border-on-tertiary/20 overflow-hidden"
        >
          <div 
            className="absolute bottom-0 left-0 w-full bg-on-tertiary/20 transition-all duration-75" 
            style={{ height: `${holdProgress}%` }}
          />
          <Shield size={64} className="text-on-tertiary mb-2" fill="currentColor" />
          <span className="text-5xl font-black text-on-tertiary tracking-[0.15em]">SOS</span>
          <span className="text-sm font-bold text-on-tertiary/80 mt-2 uppercase tracking-tighter">Press & Hold</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 w-full max-w-lg">
        {[
          { icon: Shield, label: 'Police', color: 'text-primary' },
          { icon: Stethoscope, label: 'Medical', color: 'text-tertiary' },
          { icon: Truck, label: 'Fire', color: 'text-[#E65100]' },
        ].map((item, idx) => (
          <button key={idx} className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-4 flex flex-col items-center justify-center gap-2 active:scale-95 transition-all shadow-sm hover:border-primary/30">
            <item.icon size={32} className={item.color} />
            <span className="text-sm font-bold text-on-surface">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="w-full max-w-lg bg-surface-container-low rounded-2xl p-4 flex items-center gap-4 border border-outline-variant shadow-sm transition-all hover:bg-surface-container">
        <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-dim shrink-0 shadow-inner">
          <img 
            className="w-full h-full object-cover grayscale-[30%] opacity-80" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMWyHXUrwN3p2HiHWPaomRF3tMIjZjSg1-4AGRUJvzWN2lxzHVb6dmnmn2ZzjWHBwsFePQbvgfU0Llo3wxq2Gg0q46_leAQdHygtByLcKuc2DUqADS8IeN4H4gpslR6Q_FJXHHxJtJ2733RraYyTTc-ZXipdmy4jpBjifjB2TFCuDs0LBgNgQ8IWAW7pbRq3XP0bCOt9j9er3ZkbZTBDusrmGBaWUdwtnvZfyz0IzfJB-EBqUSl_g8Ly9frEkKmbNMLN-5cMX051-o" 
            alt="Map"
          />
        </div>
        <div className="flex-1">
          <p className="text-[10px] font-black text-primary mb-0.5 tracking-wider uppercase">Current Location</p>
          <p className="text-base font-extrabold text-on-surface leading-tight">128 Market Street, Floor 4</p>
          <div className="flex items-center gap-1.5 mt-1 text-on-surface-variant">
            <LocateFixed size={12} className="text-primary" />
            <span className="text-[11px] font-bold">Precise to 5 meters</span>
          </div>
        </div>
        <button className="p-2 bg-primary-fixed text-primary rounded-full hover:bg-primary-container transition-colors active:scale-90">
          <Share2 size={20} />
        </button>
      </div>
    </div>
  );
};
