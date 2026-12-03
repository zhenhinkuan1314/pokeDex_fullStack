import React from 'react';
import {
  LayoutDashboard,
  Sparkles,
  FileText,
  Bot,
  Globe,
  BarChart3,
  ShoppingCart,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'pokedex', label: 'Pokedex', icon: Sparkles },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'landing', label: 'Landing Page', icon: FileText },
  { id: 'chatbot', label: 'Chatbot', icon: Bot },
  { id: 'website', label: 'Website Management', icon: Globe },
  { id: 'analytics', label: 'Analytics & Leads', icon: BarChart3 },
];

export default function Sidebar({ activePage, onSelectPage }) {
  return (
    <aside className="w-60 shrink-0 bg-[#151830] border-r border-slate-800/70 flex flex-col py-6 px-4">
      <div className="flex items-center gap-2.5 px-3 mb-8">
        <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
          <ShoppingCart size={20} />
        </div>
        <span className="text-white font-semibold text-lg tracking-tight">logo here</span>
      </div>

      <nav className="space-y-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPage(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-600/20 text-indigo-400 border-l-2 border-indigo-500'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}