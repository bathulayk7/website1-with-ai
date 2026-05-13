import { Bolt, MoreVertical, UserPlus } from 'lucide-react';
import { Guardian } from '../types';

export const ContactsView = () => {
  const guardians: Guardian[] = [
    { id: '1', name: 'Sarah Miller', status: 'Watching', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmWMEdG_Rhs1PXB7t7zMV7OIwsjSbaLRGsmAsIj8wpB5ysjMUnXq-2lYmsujAEjuQlMkYKwcPqNmzURI1KT-a9aH2aniOgHoQEZfu-EA4jqknQNQwTTtC6HAQxVr7jijTmFe29sEY2UuL2fv6gJX6wCr8L8wV4yzGpwfVxw8TiIc_tIMCTfs8fBmjzRDvjX--quWvGU1Cii4Fqhm39-R80auf82LI0QAYBu_9Upt2T2FBZrGsc3kx5TBQr4zwkb4Is7wwLQrixcs09' },
    { id: '2', name: 'Mark Thompson', status: 'Notified', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpRRece0lUTJpQP3UjHDZkS58VghIy8biPaG2Fd2lc4L68r_7XSZyr6wVBazqH-KsWva3zzRTtnMjBteZ2SvqgFOOEOkalwSFTYh2e3WPxc6Yk2plVoKADO9ZfcN2zSDYWJ3YmcMFdZuT_ksd55_8izgeYm4l79O_ovMK45dG0YWmfsF7jaxYo1noqhkheuNWq8oqn5tjyVtB3mGBlHtd_DiBIBnG8a_BDgcpB1iDDkRgnj3VOIPqFX3_iaj1tdrSsZ9Kjdmtnwo7d' },
    { id: '3', name: 'Elena Rodriguez', status: 'Standby', initials: 'ER' },
  ];

  return (
    <div className="flex-1 p-5 pb-32 space-y-8 overflow-y-auto max-w-2xl mx-auto w-full">
      <section className="space-y-2">
        <h2 className="text-4xl font-black text-on-background tracking-tight">Trusted Contacts</h2>
        <p className="text-on-surface-variant font-bold opacity-70">Manage the people who will be notified in case of emergency.</p>
      </section>

      <div className="bg-surface-container-low border border-outline-variant p-5 rounded-3xl shadow-md group">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="bg-primary/10 text-primary p-4 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
              <Bolt size={24} fill="currentColor" />
            </div>
            <div>
              <h3 className="font-black text-lg text-on-surface tracking-tight">Auto-Alert</h3>
              <p className="text-xs font-bold text-on-surface-variant opacity-70">Instantly notify guardians when SOS is triggered.</p>
            </div>
          </div>
          <div className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-14 h-8 bg-secondary-container rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary shadow-inner" />
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-black text-primary uppercase tracking-[0.2em]">Your Guardians ({guardians.length})</span>
        </div>

        {guardians.map((guardian) => (
          <div 
            key={guardian.id} 
            className="group bg-surface-container-lowest border border-outline-variant p-4 rounded-3xl flex items-center justify-between hover:bg-white hover:shadow-xl transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4">
              {guardian.avatar ? (
                <img 
                  src={guardian.avatar} 
                  alt={guardian.name} 
                  className="w-16 h-16 rounded-full object-cover border-4 border-primary-container/20 group-hover:scale-105 transition-transform" 
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center text-primary font-black text-xl group-hover:scale-105 transition-transform">
                  {guardian.initials}
                </div>
              )}
              <div className="space-y-1">
                <h4 className="text-xl font-black text-on-surface leading-none">{guardian.name}</h4>
                <div className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full shadow-sm ${
                    guardian.status === 'Watching' ? 'bg-tertiary' : 
                    guardian.status === 'Notified' ? 'bg-error' : 
                    'bg-outline'
                  }`} />
                  <span className={`text-xs font-black uppercase tracking-widest ${
                    guardian.status === 'Watching' ? 'text-tertiary' : 
                    guardian.status === 'Notified' ? 'text-error' : 
                    'text-outline'
                  }`}>{guardian.status}</span>
                </div>
              </div>
            </div>
            <button className="p-2 text-outline hover:bg-surface-container rounded-full transition-colors">
              <MoreVertical size={24} />
            </button>
          </div>
        ))}
      </section>

      <section className="pt-4 pb-12 space-y-6">
        <button className="w-full h-16 bg-primary text-white rounded-3xl font-black text-lg shadow-2 shadow-primary/30 flex items-center justify-center gap-3 active:scale-[0.98] transition-all">
          <UserPlus size={24} fill="currentColor" />
          Add Guardian
        </button>
        <p className="text-center text-sm font-bold text-on-surface-variant italic leading-relaxed opacity-60">
          "Trusted contacts can see your live location only when you trigger an alert or start a timed journey."
        </p>
      </section>
    </div>
  );
};
