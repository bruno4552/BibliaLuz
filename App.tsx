
import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { BibleReader } from './components/BibleReader';
import { MentorChat } from './components/MentorChat';
import { PlaceExplorer } from './components/PlaceExplorer';

type Tab = 'home' | 'bible' | 'maps' | 'pastor';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const renderContent = () => {
    switch(activeTab) {
      // Use explicit casting in lambda to satisfy Tab type constraints
      case 'home': return <Dashboard onNavigate={(tab: string) => setActiveTab(tab as Tab)} />;
      case 'bible': return <BibleReader />;
      case 'maps': return <PlaceExplorer />;
      case 'pastor': return <MentorChat />;
      // Fix for Error line 19: wrapping setActiveTab in a function to match (tab: string) => void signature
      default: return <Dashboard onNavigate={(tab: string) => setActiveTab(tab as Tab)} />;
    }
  };

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden">
      {/* Navegação Superior - Design Apple-style Clean com Ícones 2D Ampliados */}
      <div className="pt-6 pb-2 px-6 z-50">
        <nav className="max-w-lg mx-auto h-20 glass-premium rounded-[2.5rem] border border-white/80 shadow-2xl flex items-center justify-around px-4">
          <TabButton 
            active={activeTab === 'home'} 
            onClick={() => setActiveTab('home')} 
            icon={<HomeIcon />} 
            label="Início" 
          />
          <TabButton 
            active={activeTab === 'bible'} 
            onClick={() => setActiveTab('bible')} 
            icon={<BibleIcon />} 
            label="Bíblia" 
          />
          <TabButton 
            active={activeTab === 'maps'} 
            onClick={() => setActiveTab('maps')} 
            icon={<ExploreIcon />} 
            label="Explorar" 
          />
          <TabButton 
            active={activeTab === 'pastor'} 
            onClick={() => setActiveTab('pastor')} 
            icon={<MentorIcon />} 
            label="Mentor" 
          />
        </nav>
      </div>

      {/* Conteúdo Principal */}
      <main className="flex-1 overflow-hidden relative">
        <div className="h-full w-full overflow-y-auto no-scrollbar flex flex-col">
          <div className="flex-1">
            {renderContent()}
          </div>
          
          {/* Rodapé Institucional com Fundo 8K Ultra-Premium */}
          <footer className="mt-12 px-6 pb-12">
            <div className="max-w-xl mx-auto glass-8k rounded-[3.5rem] py-16 px-8 text-center relative overflow-hidden group">
              {/* Brilho de fundo sutil */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
              
              <div className="relative z-10 space-y-10">
                <div className="flex flex-col items-center">
                  {/* Destaque para o nome BíbliaLuz com fundo Premium */}
                  <div className="inline-block px-12 py-5 bg-white/5 rounded-[2rem] border border-white/10 shadow-2xl group-hover:scale-105 transition-all duration-700 backdrop-blur-sm">
                    <p className="text-[16px] font-black tracking-[0.8em] uppercase text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                      Bíblia<span className="gold-text">Luz</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-center gap-4">
                    <div className="h-px w-6 bg-white/10"></div>
                    <p className="text-[10px] font-bold text-slate-400 tracking-[0.4em] uppercase">
                       © 2026 • Excelência em Fé Digital
                    </p>
                    <div className="h-px w-6 bg-white/10"></div>
                  </div>
                  
                  <p className="text-[13px] font-medium tracking-[0.2em] uppercase text-slate-300">
                    Criado por <span className="font-black text-indigo-400 group-hover:text-white transition-colors">Bruno Purificação</span>
                  </p>
                </div>
              </div>

              {/* Elementos decorativos 8K */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl"></div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-500/5 rounded-full blur-3xl"></div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

// Ícones SVG 2D Estilizados e Maiores
const HomeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const BibleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    <line x1="8" y1="6" x2="16" y2="6"></line>
    <line x1="8" y1="10" x2="16" y2="10"></line>
  </svg>
);

const ExploreIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
  </svg>
);

const MentorIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    <path d="M8 9l3 3 3-3"></path>
  </svg>
);

const TabButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-20 h-16 transition-all duration-300 relative group ${
      active ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
    }`}
  >
    <div className={`transition-all duration-300 ${active ? 'scale-110 translate-y-[-2px]' : 'opacity-60 group-hover:opacity-100 group-hover:scale-105'}`}>
      {icon}
    </div>
    <span className={`text-[9px] font-black uppercase tracking-[0.2em] mt-1 transition-all duration-300 ${active ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
      {label}
    </span>
    {active && <div className="tab-indicator !bottom-0 w-1.5 h-1.5" />}
  </button>
);

export default App;
