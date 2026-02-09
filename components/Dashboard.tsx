
import React, { useState, useEffect } from 'react';
import { getVerseOfTheDay, generateVerseImage } from '../services/gemini';
import { Discipleship } from './Discipleship';

export const Dashboard: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const [verse, setVerse] = useState<{ text: string, ref: string } | null>(null);
  const [verseImage, setVerseImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showJourney, setShowJourney] = useState(false);
  
  // Simulação de usuários online dinâmicos
  const [onlineCount, setOnlineCount] = useState(12432);

  useEffect(() => {
    const loadDaily = async () => {
      setLoading(true);
      const v = await getVerseOfTheDay();
      setVerse(v);
      if (v) {
        const img = await generateVerseImage(v.text);
        setVerseImage(img);
      }
      setLoading(false);
    };
    loadDaily();

    // Intervalo para mudar a contagem de usuários online (simulando atividade real)
    const interval = setInterval(() => {
      setOnlineCount(prev => {
        // Gera uma variação aleatória entre -3 e +5 para dar sensação de crescimento
        const change = Math.floor(Math.random() * 9) - 3;
        const newCount = prev + change;
        // Garante que o número não caia muito abaixo do inicial
        return newCount < 12000 ? 12000 + Math.floor(Math.random() * 100) : newCount;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const formatOnlineCount = (num: number) => {
    return (num / 1000).toFixed(1) + 'k';
  };

  if (showJourney) return (
    <div className="animate-in fade-in duration-500">
       <button onClick={() => setShowJourney(false)} className="m-6 flex items-center gap-2 font-black text-[10px] uppercase tracking-[0.2em] text-indigo-600 bg-indigo-50 px-5 py-2.5 rounded-full hover:bg-indigo-100 transition-all">
         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
         Voltar
       </button>
       <Discipleship />
    </div>
  );

  return (
    <div className="p-6 md:p-12 max-w-5xl mx-auto space-y-12 animate-slide-up pb-20">
      {/* Header Saudação */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em]">Momento de Reflexão</h2>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
            Graça e <span className="text-indigo-600 italic display-font">Paz</span>.
          </h1>
        </div>
        <div className="flex items-center gap-4 bg-white/50 backdrop-blur-sm p-2 rounded-full border border-white shadow-sm">
           <div className="flex -space-x-2 pl-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm transition-transform hover:scale-110">
                   <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 25}`} alt="User" />
                </div>
              ))}
           </div>
           <div className="pr-4 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest transition-all duration-1000">
                +{formatOnlineCount(onlineCount)} Online
              </p>
           </div>
        </div>
      </header>

      {/* Hero Banner Limpo e Imersivo */}
      <section className="relative group overflow-hidden rounded-[2.5rem] aspect-[4/5] md:aspect-[21/9] shadow-2xl bg-slate-100 border border-white">
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-50 text-slate-400 flex-col gap-4">
            <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[10px] font-black tracking-[0.3em] uppercase animate-pulse">Inspirando o hoje...</p>
          </div>
        ) : (
          <>
            <img 
              src={verseImage || 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=2070&auto=format&fit=crop'} 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[10s] ease-out"
              alt="Background"
            />
            <div className="absolute inset-0 hero-gradient"></div>
            <div className="absolute inset-0 p-8 md:p-16 flex flex-col justify-end">
              <span className="bg-white/20 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-[0.4em] px-4 py-1.5 rounded-full w-fit mb-6 border border-white/20">Versículo do Dia</span>
              <p className="display-font text-2xl md:text-4xl text-white font-bold leading-tight mb-4 drop-shadow-md">
                "{verse?.text}"
              </p>
              <p className="text-indigo-200 font-black tracking-[0.3em] text-xs uppercase">{verse?.ref}</p>
            </div>
          </>
        )}
      </section>

      {/* Grid de Ações - Estilo Clean Modern */}
      <section className="grid md:grid-cols-2 gap-6">
        <div 
          onClick={() => setShowJourney(true)}
          className="group relative overflow-hidden rounded-[2rem] p-8 bg-indigo-600 text-white cursor-pointer hover:shadow-2xl hover:shadow-indigo-200 transition-all duration-500"
        >
          <div className="relative z-10 space-y-6">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">✨</div>
            <div>
               <h4 className="text-2xl font-black mb-2">Jornada da Fé</h4>
               <p className="text-indigo-100 text-sm opacity-80">Primeiros passos para uma vida transformada em Cristo.</p>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
            <span className="text-6xl">✦</span>
          </div>
        </div>

        <div 
          onClick={() => onNavigate('maps')}
          className="group relative overflow-hidden rounded-[2rem] p-8 bg-white border border-slate-100 cursor-pointer hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500"
        >
          <div className="relative z-10 space-y-6">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">📍</div>
            <div>
               <h4 className="text-2xl font-black text-slate-900 mb-2">Mapa Bíblico</h4>
               <p className="text-slate-400 text-sm">Explore os lugares sagrados onde a história foi escrita.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Humores / Necessidades */}
      <section className="space-y-6">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-center md:text-left">O que você precisa hoje?</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MoodButton emoji="🌱" label="Esperança" onClick={() => onNavigate('pastor')} />
          <MoodButton emoji="🔥" label="Força" onClick={() => onNavigate('pastor')} />
          <MoodButton emoji="💎" label="Sapiência" onClick={() => onNavigate('pastor')} />
          <MoodButton emoji="🛡️" label="Proteção" onClick={() => onNavigate('pastor')} />
        </div>
      </section>
    </div>
  );
};

const MoodButton = ({ emoji, label, onClick }: any) => (
  <button 
    onClick={onClick}
    className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-50 hover:border-indigo-100 hover:shadow-lg transition-all text-left group"
  >
    <span className="text-2xl group-hover:scale-110 transition-transform">{emoji}</span>
    <span className="font-black uppercase tracking-widest text-[9px] text-slate-500 group-hover:text-indigo-600">{label}</span>
  </button>
);
