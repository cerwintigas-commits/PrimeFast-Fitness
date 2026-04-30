import React, { useState } from 'react';
import { sections } from './content';
import { Target, Zap } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState(sections[0].id);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex font-sans">
      {/* Sidebar */}
      <aside className="w-72 border-r border-zinc-800 bg-zinc-950 fixed h-full flex flex-col hidden lg:flex z-10">
        <div className="p-6 border-b border-zinc-800">
          <h1 className="font-display font-black text-xl tracking-tight text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-emerald-400" fill="currentColor" />
            GravityHabit
          </h1>
          <p className="text-zinc-500 text-xs mt-2 uppercase tracking-widest font-semibold">Funnel Strategy Playbook</p>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-hide">
          {sections.map((s) => {
            const Icon = s.icon;
            const isActive = activeTab === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setActiveTab(s.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-emerald-500/10 text-emerald-400' 
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-zinc-500'}`} />
                {s.title}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-zinc-800 text-center">
          <p className="text-xs text-zinc-500">Execution Ready.</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-72 flex-1 relative min-w-0">
        <div className="max-w-5xl mx-auto p-6 lg:p-12 xl:p-16">
           {/* Mobile Header */}
           <div className="lg:hidden flex items-center gap-2 mb-8 pb-4 border-b border-zinc-800">
              <Zap className="w-6 h-6 text-emerald-400" fill="currentColor" />
              <h1 className="font-display font-bold text-xl text-white">GravityHabit Playbook</h1>
           </div>

           {/* Mobile Navigation Dropdown */}
           <div className="lg:hidden mb-8">
              <select 
                value={activeTab} 
                onChange={(e) => setActiveTab(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {sections.map(s => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
           </div>

           {/* Viewport */}
           <div className="relative">
              {sections.map(s => (
                 <div key={s.id} className={activeTab === s.id ? 'block' : 'hidden'}>
                    {s.component()}
                 </div>
              ))}
           </div>
        </div>
      </main>
    </div>
  );
}
