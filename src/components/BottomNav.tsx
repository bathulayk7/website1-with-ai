import { Shield, Headset, Map as MapIcon, Users, UserCircle } from 'lucide-react';
import { View } from '../types';

export const BottomNav = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => {
  const navItems: { id: View; icon: any; label: string }[] = [
    { id: 'sos', icon: Shield, label: 'SOS' },
    { id: 'support', icon: Headset, label: 'Support' },
    { id: 'map', icon: MapIcon, label: 'Map' },
    { id: 'contacts', icon: Users, label: 'Contacts' },
    { id: 'profile', icon: UserCircle, label: 'Profile' },
  ];

  return (
    <nav className="bg-surface-container-highest border-t border-outline-variant shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] fixed bottom-0 left-0 w-full flex justify-around items-center px-2 pb-6 pt-2 z-50 rounded-t-xl transition-all">
      {navItems.map((item) => {
        const isActive = currentView === item.id;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex flex-col items-center justify-center transition-all duration-300 transform active:scale-90 px-4 py-1.5 rounded-full ${
              isActive 
                ? 'bg-primary-container text-on-primary-container shadow-sm' 
                : 'text-on-secondary-container hover:bg-surface-container-high'
            }`}
          >
            <Icon size={24} fill={isActive ? "currentColor" : "none"} />
            <span className="text-[10px] font-bold mt-0.5 uppercase tracking-wider">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
