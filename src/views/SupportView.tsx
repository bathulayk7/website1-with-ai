import { Bell, Video, Locate, Bolt, MessageSquare, PhoneOff } from 'lucide-react';

export const SupportView = () => (
  <div className="flex-1 flex flex-col gap-6 p-5 pb-32 overflow-y-auto">
    <header className="flex justify-between items-center bg-error-container/20 p-4 rounded-xl border border-error/10">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 px-3 py-1 bg-error-container rounded-full animate-pulse shadow-sm">
          <div className="w-2 h-2 rounded-full bg-error" />
          <span className="text-xs font-black text-on-error-container uppercase tracking-wider">Live</span>
        </div>
        <h2 className="font-bold text-primary">Emergency Support</h2>
      </div>
      <button className="p-1.5 bg-surface text-primary rounded-full shadow-sm hover:scale-105 active:scale-95 transition-all">
        <Bell size={18} />
      </button>
    </header>

    <section className="relative aspect-video w-full rounded-2xl overflow-hidden bg-inverse-surface shadow-2xl group cursor-pointer">
      <img 
        alt="Live Feed" 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtXxRsH9A2KW_lK-w3ywaKxB99liPJZB8vBAQ_L_NRjayO5xFL8FdQOHpoT9_zXoh7rCh-29r_q8zyswJNLGjRAgiz6AYXDdKBFv0qM1k3N7Ps3Zr6HZT0KpSM0TLqZDJ1JRmNOPl7eBWCR3Gqiybsuun8QemZhSLltlHqqvLGZAPEMT08ZjAZVTLrseRgyrGo23k49vbcmLN4IAI0L5fGT5U1ZZ_fFqDO1wqS44BzdbKLP2Gzp2q0E8OcZAgca1ovFKRsWdJwm58Z" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md rounded-lg px-3 py-1.5 flex items-center gap-2 border border-white/10">
        <Video size={16} className="text-white" />
        <span className="text-white text-xs font-bold tracking-tight">Live Operator: Sarah J.</span>
      </div>
      <div className="absolute bottom-3 right-3 bg-primary/90 backdrop-blur-sm px-4 py-1.5 rounded-lg shadow-lg border border-white/10">
        <span className="text-white text-sm font-black tracking-widest tabular-nums font-mono">04:12</span>
      </div>
    </section>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="md:col-span-2 relative h-[220px] rounded-2xl overflow-hidden border border-outline-variant shadow-lg group hover:border-primary/20 transition-all cursor-crosshair">
        <img 
          alt="Location Map" 
          className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-500" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXKx71LcH9juNDGqjRuIBlT0qK954-MyFsKEtPlZe1AandD-sv-5LrMlUxzIZefkJRiUyYzlUTsnoSMpJZaVPWgUhOTyfZvCemO7ZqVFXL54VEwmNAUtmCq8HmmV773-tT9ilyLmG0Wkge08zjcbpr_BnAWNonZ__JZ1Dd4fvmlXIJ51FwAqRznp4NkV3YKnl_IbInkeqaxbL_5dIdU9UsF9nVZS-jjaowwl6_2WMc78-9RSYA_6OJzLphYwtqM7I-UexRpZjZNDMz" 
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping" />
            <div className="relative bg-primary p-2 rounded-full shadow-2xl border-4 border-white">
              <Locate size={20} className="text-white" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-3 left-3 bg-surface/95 backdrop-blur-lg p-3 rounded-xl border border-outline-variant shadow-xl">
          <p className="text-[10px] font-black text-primary uppercase tracking-wider">Precision: 4 meters</p>
          <p className="text-xs font-bold text-on-surface-variant mt-0.5">42.3601° N, 71.0589° W</p>
        </div>
      </div>

      <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant flex flex-col justify-between shadow-md group hover:border-primary/30 transition-all">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <Bolt size={20} fill="currentColor" />
            </div>
            <h3 className="font-bold text-on-surface">Secure Line</h3>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">Encrypted data stream shared with responders and guardians.</p>
        </div>
        <div className="mt-4">
          <div className="h-2 w-full bg-outline-variant/30 rounded-full overflow-hidden shadow-inner">
            <div className="h-full bg-primary w-3/4 rounded-full" />
          </div>
          <p className="text-[9px] uppercase font-black text-primary mt-2 tracking-widest text-center">Connection Strength: High</p>
        </div>
      </div>
    </div>

    <div className="flex flex-col gap-3">
      <button className="w-full py-4 bg-surface-container-highest hover:bg-surface-container-high text-primary border-2 border-primary/50 rounded-2xl flex items-center justify-center gap-3 transition-all hover:border-primary shadow-sm active:scale-[0.98]">
        <MessageSquare size={24} className="animate-bounce" />
        <span className="font-black text-lg tracking-tight">Silent Chat</span>
      </button>

      <div className="mt-4 flex flex-col items-center gap-4">
        <button className="w-20 h-20 bg-error text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(186,26,26,0.3)] active:scale-90 transition-all group relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <PhoneOff size={32} />
        </button>
        <div className="bg-error-container/50 px-4 py-1.5 rounded-full">
           <p className="text-[10px] font-black text-error uppercase tracking-[0.2em]">Hold to Hang Up</p>
        </div>
      </div>
    </div>
  </div>
);
