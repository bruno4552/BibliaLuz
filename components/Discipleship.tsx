
import React, { useState } from 'react';
import { DISCIPLESHIP_JOURNEY } from '../constants';

export const Discipleship: React.FC = () => {
  const [openLesson, setOpenLesson] = useState<typeof DISCIPLESHIP_JOURNEY[0] | null>(null);

  return (
    <div className="p-8 md:p-24 max-w-5xl mx-auto animate-slide-up pb-32">
      <header className="mb-20 text-center md:text-left space-y-6">
        <div className="inline-block px-6 py-2 glass-8k text-indigo-400 rounded-full text-[10px] font-black uppercase tracking-[0.5em] mb-4 border-indigo-500/20">
          Caminho do Discipulado
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter display-font italic leading-none">
          O Despertar da <span className="gold-text">Luz</span>
        </h1>
        <p className="text-slate-500 text-xl max-w-2xl font-light">Sua metamorfose espiritual documentada em passos de sabedoria e poder.</p>
      </header>

      <div className="grid gap-10">
        {DISCIPLESHIP_JOURNEY.map((step, idx) => (
          <div 
            key={step.id}
            onClick={() => setOpenLesson(step)}
            className="group relative glass-8k p-10 rounded-[3.5rem] cursor-pointer flex items-center gap-10 hover:border-white/20 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-10 opacity-[0.02] pointer-events-none group-hover:opacity-[0.05] transition-opacity">
               <span className="text-[12rem] display-font font-black italic">{idx + 1}</span>
            </div>
            <div className="w-20 h-20 gold-border rounded-[2rem] flex items-center justify-center text-4xl shadow-2xl transition-transform group-hover:rotate-6">
              {step.icon}
            </div>
            <div className="flex-1 space-y-2">
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em]">Módulo {idx + 1}</span>
              <h3 className="text-3xl font-black text-white display-font">{step.title}</h3>
              <p className="text-slate-500 text-lg line-clamp-1">{step.description}</p>
            </div>
            <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center text-slate-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all shadow-xl">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M9 5l7 7-7 7" /></svg>
            </div>
          </div>
        ))}
      </div>

      {/* Modal de Lição 8K */}
      {openLesson && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex items-end md:items-center justify-center p-0 md:p-10 animate-in fade-in duration-500">
          <div className="bg-slate-900 w-full max-w-4xl h-full md:h-auto md:max-h-[85vh] md:rounded-[4rem] rounded-t-[4rem] overflow-hidden flex flex-col border-t border-white/10 shadow-[0_100px_200px_rgba(0,0,0,1)] animate-slide-up">
            <div className="p-12 md:p-20 overflow-y-auto no-scrollbar flex-1 space-y-12">
              <div className="flex justify-between items-start">
                <div className="w-24 h-24 gold-border rounded-[2.5rem] flex items-center justify-center text-5xl shadow-2xl">
                  {openLesson.icon}
                </div>
                <button 
                  onClick={() => setOpenLesson(null)}
                  className="p-5 glass-8k rounded-full hover:bg-white/10 text-white transition-all"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              
              <div className="space-y-4">
                 <p className="text-amber-500 font-black tracking-[0.6em] text-[10px] uppercase">Conhecimento Sagrado</p>
                 <h1 className="text-5xl md:text-7xl font-black text-white display-font tracking-tighter leading-none italic">{openLesson.title}</h1>
              </div>

              <div className="prose prose-invert prose-2xl max-w-none text-slate-300 space-y-10 bible-font">
                {openLesson.content.split('\n\n').map((p, i) => (
                  <p key={i} className="leading-relaxed opacity-90">{p.replace('###', '')}</p>
                ))}
              </div>
            </div>
            <div className="p-12 md:p-20 border-t border-white/5 bg-black/40">
              <button 
                onClick={() => setOpenLesson(null)}
                className="w-full py-8 bg-indigo-600 text-white rounded-[2.5rem] font-black text-sm uppercase tracking-[0.5em] shadow-[0_20px_60px_rgba(99,102,241,0.4)] hover:scale-[1.02] active:scale-95 transition-all"
              >
                Selar este Ensinamento
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
