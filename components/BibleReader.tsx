
import React, { useState, useEffect } from 'react';
import { BIBLE_BOOKS } from '../constants';
import { getBibleVerses, getBiblicalExplanation } from '../services/gemini';

export const BibleReader: React.FC = () => {
  const [book, setBook] = useState(BIBLE_BOOKS[0]);
  const [chapter, setChapter] = useState(1);
  const [verses, setVerses] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState<{ text: string, verse: string } | null>(null);
  const [explaining, setExplaining] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await getBibleVerses(book.name, chapter);
      setVerses(data);
      setLoading(false);
    };
    load();
  }, [book, chapter]);

  const handleExplain = async (verseNum: number, text: string) => {
    setExplaining(true);
    const verseRef = `${book.name} ${chapter}:${verseNum}`;
    const desc = await getBiblicalExplanation(verseRef + " - " + text);
    setExplanation({ text: desc || '', verse: verseRef });
    setExplaining(false);
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <header className="px-6 py-4 flex items-center justify-between sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-50">
        <div className="max-w-xl mx-auto w-full flex items-center justify-between">
          <select 
            className="font-black text-xs bg-transparent border-none outline-none cursor-pointer text-slate-900 uppercase tracking-widest"
            value={book.name}
            onChange={(e) => {
              const selected = BIBLE_BOOKS.find(b => b.name === e.target.value);
              if(selected) { setBook(selected); setChapter(1); }
            }}
          >
            {BIBLE_BOOKS.map(b => <option key={b.name} value={b.name}>{b.name}</option>)}
          </select>
          
          <div className="flex items-center gap-4">
            <button onClick={() => setChapter(c => Math.max(1, c - 1))} className="p-2 hover:bg-slate-50 rounded-full transition-all text-slate-400">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">Cap. {chapter}</span>
            <button onClick={() => setChapter(c => Math.min(book.chaptersCount, c + 1))} className="p-2 hover:bg-slate-50 rounded-full transition-all text-slate-400">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8 md:p-20 no-scrollbar">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center gap-4 text-slate-200">
            <div className="w-10 h-10 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[10px] font-black uppercase tracking-widest">Acessando as Escrituras...</p>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto space-y-12 mb-32">
            <h1 className="text-center text-4xl font-black text-slate-900 display-font italic mb-16">{book.name} {chapter}</h1>
            <div className="body-font text-xl md:text-2xl leading-[2] text-slate-700 text-justify font-normal selection:bg-indigo-100">
              {verses.map(v => (
                <span 
                  key={v.number} 
                  onClick={() => handleExplain(v.number, v.text)}
                  className="inline group cursor-help hover:text-indigo-600 transition-colors"
                >
                  <sup className="text-[11px] font-bold text-indigo-400 mr-1.5">{v.number}</sup>
                  {v.text}{' '}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal de Explicação - Visual Clean */}
      {(explanation || explaining) && (
        <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-end md:items-center justify-center p-6 animate-in fade-in">
          <div className="bg-white w-full max-w-xl rounded-[2rem] p-10 shadow-2xl border border-slate-100 animate-slide-up">
            {explaining ? (
              <div className="py-16 flex flex-col items-center gap-6 text-center">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="font-black text-slate-900 text-sm uppercase tracking-widest">Sondando a Palavra...</p>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">Sabedoria</span>
                    <h3 className="text-3xl font-black text-slate-900 display-font mt-3 italic">{explanation?.verse}</h3>
                  </div>
                  <button onClick={() => setExplanation(null)} className="p-2 hover:bg-slate-50 rounded-full text-slate-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
                
                <p className="text-lg leading-relaxed text-slate-600 body-font italic">
                  {explanation?.text}
                </p>

                <button 
                  onClick={() => setExplanation(null)}
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-indigo-600 transition-all"
                >
                  Amém
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
