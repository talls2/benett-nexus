import React from 'react';
import Hero from './components/Hero';
import NexusModel from './components/NexusModel';
import TheVault from './components/TheVault';

function App() {
  return (
    <div className="bg-[#020617] min-h-screen selection:bg-blue-500/30">
      {/* 1. Header Navigation (Optional) */}
      <header className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-[#020617]/50 backdrop-blur-md border-b border-white/5">
        <div className="text-white font-black tracking-tighter">BENETT<span className="text-blue-500">NEXUS</span></div>
        <div className="text-[10px] text-slate-500 font-mono uppercase tracking-widest hidden md:block italic">
          High Performance Collective
        </div>
      </header>

      {/* 2. Page Sections */}
      <Hero />
      <NexusModel />
      <TheVault />

      {/* 3. Simple Footer */}
      <footer className="py-20 text-center border-t border-white/5">
        <p className="text-slate-600 font-mono text-[9px] uppercase tracking-[0.5em]">
          Benett Nexus // 2026 // Orchestrating Excellence
        </p>
      </footer>
    </div>
  );
}

export default App;