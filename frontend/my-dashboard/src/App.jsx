import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import DashboardPage from './pages/DashboardPage';
import PokedexPage from './pages/PokedexPage';

export default function App() {
  const [activePage, setActivePage] = useState('pokedex');

  return (
    <div className="w-screen max-w-full min-h-screen bg-[#111326] text-slate-200 flex overflow-x-hidden">
      <Sidebar activePage={activePage} onSelectPage={setActivePage} />

      <main className="flex-1 w-full min-w-0 p-6 space-y-6 overflow-y-auto">
        <Topbar />

        {activePage === 'dashboard' && <DashboardPage />}
        {activePage === 'pokedex' && <PokedexPage />}
        {activePage !== 'dashboard' && activePage !== 'pokedex' && (
          <div className="bg-[#1a1d3a] p-6 rounded-xl border border-slate-800/60 text-sm text-slate-400">
            Page <span className="text-white font-semibold capitalize">{activePage}</span> is not built yet.
          </div>
        )}
      </main>
    </div>
  );
}