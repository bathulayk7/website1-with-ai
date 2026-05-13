/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { View } from './types.ts';
import { TopAppBar } from './components/TopAppBar.tsx';
import { BottomNav } from './components/BottomNav.tsx';
import { SOSView } from './views/SOSView.tsx';
import { SupportView } from './views/SupportView.tsx';
import { MapView } from './views/MapView.tsx';
import { ContactsView } from './views/ContactsView.tsx';
import { ProfileView } from './views/ProfileView.tsx';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('sos');

  const getTitle = (view: View) => {
    switch (view) {
      case 'sos': return "Guardian Safety";
      case 'support': return "Support Hub";
      case 'map': return "Safety Map";
      case 'contacts': return "My Guardians";
      case 'profile': return "Profile Settings";
      default: return "Guardian Safety";
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/10">
      <TopAppBar 
        onMenuClick={() => window.alert("Menu coming soon!")} 
        title={getTitle(currentView)}
      />
      
      <main className="flex-1 flex flex-col overflow-hidden pb-24 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -10 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="flex-1 flex flex-col bg-background"
          >
            {currentView === 'sos' && <SOSView />}
            {currentView === 'support' && <SupportView />}
            {currentView === 'map' && <MapView />}
            {currentView === 'contacts' && <ContactsView />}
            {currentView === 'profile' && <ProfileView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav 
        currentView={currentView} 
        setView={(v) => {
          if ('vibrate' in navigator) {
            navigator.vibrate(10);
          }
          setCurrentView(v);
        }} 
      />
    </div>
  );
}
