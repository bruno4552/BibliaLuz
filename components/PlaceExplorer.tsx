
import React, { useState } from 'react';
import { getBiblicalPlaceInfo } from '../services/gemini';

export const PlaceExplorer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ text: string, maps?: any[] } | null>(null);

  const handleSearch = async (q?: string) => {
    const searchQuery = q || query;
    if (!searchQuery.trim()) return;
    setLoading(true);
    const data = await getBiblicalPlaceInfo(searchQuery);
    setResult(data);
    setLoading(false);
  };

  const places = ["Jerusalém", "Galileia", "Belém", "Sinai", "Jordão", "Damasco"];

  return (
    <div className="p-8 md:p-24 max-w-5xl mx-auto space-y-16 animate-slide-up pb-32">
      <header className="text-center space-y-4">
        <div className="inline-block px-6 py-2 glass-8k text-amber-500 rounded-full text-[10px] font-black uppercase tracking-[0.5em] mb-4 border-amber-500/20">
          Exploração Arqueológica
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter display-font italic">Geografia <span className="gold-text">Sacra</span></h1>
        <p className="text-slate-500 mt-6 max-w-2xl mx-auto text-lg">Mergulhe nas coordenadas onde a eternidade cruzou a história.</p>
      </header>

      <div className="relative group max-w-3xl mx-auto">
        <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-indigo-500 rounded-[3rem] blur opacity-10 group-hover:opacity-30 transition duration-1000"></div>
        <div className="relative">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Ex: Onde Jesus foi batizado?"
            className="w-full h-24 px-10 bg-slate-900 rounded-[3rem] border border-white/5 outline-none text-xl font-bold text-white placeholder:text-slate-600 focus:ring-2 focus:ring-amber-500/20 transition-all pr-40"
          />
          <button 
            onClick={() => handleSearch()}
            className="absolute right-3 top-3 bottom-3 px-10 bg-amber-500 text-slate-950 rounded-[2.5rem] font-black text-[10px] uppercase tracking-[0.3em] hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_30px_rgba(251,191,36,0.3)]"
          >
            Sondar
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {places.map(p => (
          <button 
            key={p} 
            onClick={() => { setQuery(p); handleSearch(p); }}
            className="px-6 py-3 glass-8k rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-white hover:border-white/20 transition-all"
          >
            {p}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-24 flex flex-col items-center justify-center gap-10">
          <div className="w-20 h-20 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-[10px] font-black text-amber-500/50 uppercase tracking-[0.5em] animate-pulse">Cruzando dados históricos...</p>
        </div>
      ) : result ? (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8">
          <div className="glass-8k p-12 md:p-16 rounded-[4rem] border border-white/10 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                <span className="text-[15rem] display-font italic text-white leading-none">Geo</span>
             </div>
             <div className="relative z-10 space-y-10">
                <h3 className="text-[10px] font-black text-amber-500 uppercase tracking-[0.5em] bg-white/5 w-fit px-6 py-2 rounded-full border border-white/10">Manuscrito Geográfico</h3>
                <p className="text-2xl leading-relaxed text-slate-300 font-light whitespace-pre-wrap display-font">{result.text}</p>
             </div>
          </div>

          {result.maps && result.maps.length > 0 && (
            <div className="grid gap-6 max-w-2xl mx-auto">
              {result.maps.map((m: any, i: number) => (
                <a 
                  key={i} 
                  href={m.maps?.uri} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-6 p-8 glass-8k rounded-[2.5rem] border border-white/5 hover:border-amber-500/30 transition-all group"
                >
                  <div className="w-16 h-16 gold-border rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">📍</div>
                  <div className="flex-1">
                    <p className="font-black text-amber-500 uppercase tracking-[0.4em] text-[10px] mb-2">Google Maps 8K</p>
                    <p className="text-white font-bold text-lg">{m.maps?.title || "Ver Localização"}</p>
                  </div>
                  <svg className="w-6 h-6 text-slate-600 group-hover:text-amber-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7-7 7" /></svg>
                </a>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};
