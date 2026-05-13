import { Menu, Bell } from 'lucide-react';

export const TopAppBar = ({ onMenuClick, title = "Guardian Safety" }: { onMenuClick: () => void, title?: string }) => (
  <header className="bg-surface sticky top-0 z-50 flex justify-between items-center w-full px-5 py-2 shadow-sm border-b border-outline-variant/30 backdrop-blur-md">
    <div className="flex items-center gap-3">
      <button 
        onClick={onMenuClick}
        className="p-2 rounded-full hover:bg-surface-container-high active:scale-95 transition-all text-primary"
      >
        <Menu size={24} />
      </button>
      <h1 className="font-extrabold text-xl text-primary tracking-tight">{title}</h1>
    </div>
    <button className="p-2 rounded-full hover:bg-surface-container-high active:scale-95 transition-all text-primary">
      <Bell size={24} />
    </button>
  </header>
);
