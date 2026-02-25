import { useState, ReactNode } from 'react';
import { Book, Globe, Users, ChevronRight, Shield, Swords, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import World from './components/World';
import Characters from './components/Characters';
import Home from './components/Home';

type Tab = 'home' | 'world' | 'characters';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home setTab={setActiveTab} />;
      case 'world':
        return <World />;
      case 'characters':
        return <Characters />;
      default:
        return <Home setTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-amber-500/30">
      {/* Navigation Sidebar */}
      <nav className="fixed top-0 left-0 h-full w-64 bg-zinc-900/50 border-r border-zinc-800/50 backdrop-blur-md z-50 hidden md:flex flex-col">
        <div className="p-6 border-b border-zinc-800/50">
          <h1 className="text-xl font-serif font-bold text-amber-500 tracking-tight leading-snug">
            지독한 재앙의<br />애지중지 아가가<br />되어버렸다
          </h1>
          <p className="text-xs text-zinc-500 mt-2 font-mono uppercase tracking-widest">Noct Archive</p>
        </div>
        <div className="flex-1 py-6 px-4 space-y-2">
          <NavItem icon={<Book size={18} />} label="개요" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
          <NavItem icon={<Globe size={18} />} label="세계관" active={activeTab === 'world'} onClick={() => setActiveTab('world')} />
          <NavItem icon={<Users size={18} />} label="등장인물" active={activeTab === 'characters'} onClick={() => setActiveTab('characters')} />
        </div>
        <div className="p-4 border-t border-zinc-800/50 text-xs text-zinc-600 font-mono text-center">
          CLASSIFIED // 2486
        </div>
      </nav>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-50 bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800/50 p-4 flex items-center justify-between">
        <h1 className="text-sm font-serif font-bold text-amber-500 truncate">지독한 재앙의 애지중지 아가가 되어버렸다</h1>
        <div className="flex gap-2">
          <button onClick={() => setActiveTab('home')} className={`p-2 rounded-md ${activeTab === 'home' ? 'bg-amber-500/20 text-amber-500' : 'text-zinc-400'}`}><Book size={18} /></button>
          <button onClick={() => setActiveTab('world')} className={`p-2 rounded-md ${activeTab === 'world' ? 'bg-amber-500/20 text-amber-500' : 'text-zinc-400'}`}><Globe size={18} /></button>
          <button onClick={() => setActiveTab('characters')} className={`p-2 rounded-md ${activeTab === 'characters' ? 'bg-amber-500/20 text-amber-500' : 'text-zinc-400'}`}><Users size={18} /></button>
        </div>
      </header>

      {/* Main Content */}
      <main className="md:ml-64 min-h-screen relative">
        {/* Background Effects */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        </div>

        <div className="relative z-10 p-6 md:p-12 max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium ${
        active 
          ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]' 
          : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
      }`}
    >
      {icon}
      <span>{label}</span>
      {active && <ChevronRight size={16} className="ml-auto opacity-50" />}
    </button>
  );
}
