import { useState } from 'react';
import { Activity, Languages, Accessibility, Save, Lock } from 'lucide-react';
import { UserProfile } from '../types';

export const ProfileView = () => {
  const [profile] = useState<UserProfile>({
    name: "John Doe",
    emergencyTier: "Gold",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDONPGxm4jv5APlhf2S2n9BacFYcqVrFvWZDkSIGNIq0Uim4-UVD2quGBDtjZTqXBn5sE1AbOga1KMw3bw-lILLKgp-gCv5hkFHJIgLOW6egYiS7se2pX3_OUJFRAFmo6z5xIj8Q9_5bB4fqDdUebyTRvxIBmArkS_zy-ilqdkzcMx7xrchfwfyW58VEn2kBi1_b-e85n4dzluMwPoBiOfcs__FlNaqSxaEhUH0L5yS4uLhSQocOmtI6F5SuOteOsInDU6A062gKO2m",
    medicalInfo: {
      bloodType: "A+",
      allergies: "None",
      medications: "Vitamin C"
    },
    language: "English (US)",
    accessibility: {
      voiceEnabled: true,
      highContrast: false
    }
  });

  return (
    <div className="flex-1 p-5 pb-32 space-y-8 overflow-y-auto max-w-4xl mx-auto w-full">
      <section className="space-y-2">
        <h2 className="text-4xl font-black text-on-background tracking-tight">My Profile</h2>
        <p className="text-lg font-bold text-on-surface-variant opacity-70">Update your critical information for rescuers.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 bg-surface-container-low rounded-3xl p-8 flex flex-col items-center justify-center text-center border border-outline-variant shadow-lg group">
          <div className="relative w-32 h-32 mb-6">
            <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse group-hover:scale-110 transition-transform" />
            <img 
              src={profile.avatar} 
              alt={profile.name} 
              className="relative w-full h-full rounded-full object-cover border-6 border-white shadow-2xl transition-transform" 
            />
          </div>
          <h3 className="text-2xl font-black text-on-surface">{profile.name}</h3>
          <p className="text-sm font-black text-primary uppercase tracking-[0.2em] mt-1 opacity-70">Emergency Tier: {profile.emergencyTier}</p>
          <button className="mt-6 px-8 py-3 bg-primary text-white rounded-full font-black text-sm tracking-wide shadow-xl active:scale-95 transition-all">
            Update Photo
          </button>
        </div>

        <div className="md:col-span-2 space-y-8">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-3xl p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-4 text-primary">
              <div className="p-3 bg-primary/10 rounded-2xl">
                <Activity size={28} fill="currentColor" />
              </div>
              <h4 className="text-xl font-black tracking-tight">Medical Information</h4>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-secondary tracking-widest uppercase">Blood Type</label>
                <select className="w-full h-14 rounded-2xl border-2 border-outline-variant bg-surface px-5 font-bold cursor-pointer">
                  {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-secondary tracking-widest uppercase">Allergies</label>
                <input 
                  type="text" 
                  defaultValue={profile.medicalInfo.allergies}
                  className="w-full h-14 rounded-2xl border-2 border-outline-variant bg-surface px-5 font-bold focus:border-primary focus:ring-0" 
                  placeholder="e.g. Penicillin, Peanuts"
                />
              </div>
              <div className="sm:col-span-2 space-y-2">
                <label className="text-xs font-black text-secondary tracking-widest uppercase">Current Medications</label>
                <textarea 
                  rows={3}
                  defaultValue={profile.medicalInfo.medications}
                  className="w-full rounded-2xl border-2 border-outline-variant bg-surface p-5 font-bold focus:border-primary focus:ring-0 resize-none"
                  placeholder="List any daily medications"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-surface-container-lowest border border-outline-variant p-8 rounded-3xl shadow-xl space-y-6">
              <div className="flex items-center gap-4 text-primary">
                <div className="p-3 bg-primary/10 rounded-2xl">
                  <Languages size={24} />
                </div>
                <h4 className="text-xl font-black">Language</h4>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-secondary uppercase tracking-widest">Primary</label>
                <select className="w-full h-14 rounded-2xl border-2 border-outline-variant bg-surface px-5 font-bold cursor-pointer">
                  {['English (US)', 'Spanish', 'French', 'German'].map(l => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant p-8 rounded-3xl shadow-xl space-y-6">
              <div className="flex items-center gap-4 text-primary">
                <div className="p-3 bg-primary/10 rounded-2xl">
                  <Accessibility size={24} />
                </div>
                <h4 className="text-xl font-black">Accessibility</h4>
              </div>
              <div className="space-y-5">
                {[
                  { id: 'voice', label: 'Voice-Enabled', active: profile.accessibility.voiceEnabled },
                  { id: 'contrast', label: 'High Contrast', active: profile.accessibility.highContrast },
                ].map(opt => (
                  <div key={opt.id} className="flex justify-between items-center group cursor-pointer">
                    <span className="font-bold text-on-surface group-hover:text-primary transition-colors">{opt.label}</span>
                    <div className={`w-12 h-7 rounded-full relative transition-all duration-300 ${opt.active ? 'bg-primary shadow-lg' : 'bg-outline-variant'}`}>
                      <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${opt.active ? 'left-6' : 'left-1'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button className="flex-1 h-16 bg-primary text-white rounded-3xl font-black text-lg shadow-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all">
              <Save size={24} fill="currentColor" />
              Save All Changes
            </button>
            <button className="px-12 h-16 rounded-3xl border-2 border-outline-variant font-black text-on-surface-variant hover:bg-surface-container-high transition-all active:scale-[0.98]">
              Cancel
            </button>
          </div>
        </div>
      </div>

      <footer className="flex flex-col items-center gap-2 py-12 opacity-40">
        <div className="flex items-center gap-2">
          <Lock size={16} />
          <span className="text-xs font-black uppercase tracking-widest">Encrypted End-to-End Security</span>
        </div>
      </footer>
    </div>
  );
};
