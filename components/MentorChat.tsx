
import React, { useState, useRef, useEffect } from 'react';
import { chatWithMentor, getPastoralPrayer } from '../services/gemini';
import { ChatMessage } from '../types';

type ViewMode = 'menu' | 'chat' | 'prayer';

export const MentorChat: React.FC = () => {
  const [view, setView] = useState<ViewMode>('menu');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: 'A paz do Senhor, amado. Sou seu Mentor Digital. Em que posso auxiliá-lo em sua jornada de fé hoje? Sinta-se em casa para escrever ou falar ao meu coração.' }
  ]);
  const [input, setInput] = useState('');
  const [prayerInput, setPrayerInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [prayerResponse, setPrayerResponse] = useState<string | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (view === 'chat') {
      scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, view]);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = window.setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setRecordingTime(0);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await handleSendAudio(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Erro microfone:", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSendAudio = async (audioBlob: Blob) => {
    setIsTyping(true);
    setMessages(prev => [...prev, { role: 'user', content: "🎙️ Mensagem por Áudio" }]);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      reader.onloadend = async () => {
        const base64Audio = (reader.result as string).split(',')[1];
        const response = await chatWithMentor("", messages, { data: base64Audio, mimeType: 'audio/webm' });
        setMessages(prev => [...prev, { role: 'model', content: response || "O Espírito fala, mas houve uma falha técnica. Poderia repetir?" }]);
        setIsTyping(false);
      };
    } catch (e) {
      setIsTyping(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);
    try {
      const response = await chatWithMentor(userMessage, messages);
      setMessages(prev => [...prev, { role: 'model', content: response || "A conexão falhou. Vamos tentar novamente em oração." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handlePrayerSubmit = async () => {
    if (!prayerInput.trim() || isTyping) return;
    setIsTyping(true);
    const response = await getPastoralPrayer(prayerInput);
    setPrayerResponse(response);
    setIsTyping(false);
  };

  if (view === 'menu') {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center p-8 md:p-24 space-y-12 animate-in fade-in zoom-in duration-700">
        <header className="text-center space-y-6">
          <div className="inline-flex items-center gap-3 px-6 py-2 glass-8k rounded-full border border-emerald-500/20 shadow-lg">
             <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.4em]">Pastor Online Agora</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white display-font italic leading-none tracking-tighter">
            Centro de <span className="gold-text">Aconselhamento</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl max-w-xl mx-auto font-light leading-relaxed">
            Não caminhe sozinho. Receba orientação espiritual fundamentada na Palavra em tempo real.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
           <button 
             onClick={() => setView('chat')}
             className="group relative overflow-hidden glass-8k p-12 rounded-[3.5rem] text-left transition-all hover:-translate-y-2 border border-white/5 hover:border-indigo-500/30 shadow-2xl"
           >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                <svg className="w-32 h-32 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
              </div>
              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center text-3xl shadow-2xl">💬</div>
                <div>
                   <h3 className="text-2xl font-black text-white mb-2">Converse com Pastor Online</h3>
                   <p className="text-slate-400 text-sm">Inicie uma conversa por texto ou voz agora mesmo.</p>
                </div>
              </div>
           </button>

           <button 
             onClick={() => setView('prayer')}
             className="group relative overflow-hidden glass-8k p-12 rounded-[3.5rem] text-left transition-all hover:-translate-y-2 border border-white/5 hover:border-amber-500/30 shadow-2xl"
           >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                <svg className="w-32 h-32 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </div>
              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 bg-amber-500 rounded-3xl flex items-center justify-center text-3xl shadow-2xl">🕊️</div>
                <div>
                   <h3 className="text-2xl font-black text-white mb-2">Pedidos de Oração</h3>
                   <p className="text-slate-400 text-sm">Deixe seu clamor e receba uma intercessão pastoral imediata.</p>
                </div>
              </div>
           </button>
        </div>

        <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.6em] animate-pulse">
           Privacidade e Acolhimento 8K Digital
        </p>
      </div>
    );
  }

  if (view === 'prayer') {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center p-8 md:p-24 space-y-12 animate-in fade-in duration-500 overflow-y-auto no-scrollbar">
        <div className="max-w-3xl w-full space-y-12">
          <header className="text-center space-y-6">
            <button onClick={() => {setView('menu'); setPrayerResponse(null); setPrayerInput('');}} className="mb-8 px-6 py-2.5 glass-8k rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-white transition-all inline-flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
              Voltar ao Menu
            </button>
            <h2 className="text-5xl font-black text-white display-font italic">Altar de <span className="gold-text">Oração</span></h2>
            <p className="text-slate-500 text-lg">"Clama a mim, e responder-te-ei, e anunciar-te-ei coisas grandes e firmes que não sabes." — Jeremias 33:3</p>
          </header>

          {prayerResponse ? (
            <div className="glass-8k p-12 rounded-[3.5rem] border border-amber-500/20 shadow-2xl space-y-8 animate-in zoom-in duration-500">
               <div className="w-20 h-20 bg-amber-500 rounded-3xl flex items-center justify-center text-4xl mx-auto shadow-2xl">📖</div>
               <div className="text-center space-y-6">
                 <p className="text-2xl text-slate-200 font-light leading-relaxed italic display-font whitespace-pre-wrap">{prayerResponse}</p>
                 <div className="pt-8 border-t border-white/5">
                   <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.4em]">Sua oração foi apresentada diante do Trono</p>
                 </div>
                 <button 
                  onClick={() => {setPrayerResponse(null); setPrayerInput('');}}
                  className="mt-6 px-10 py-5 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all"
                 >
                   Fazer outro pedido
                 </button>
               </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="glass-8k p-4 rounded-[3.5rem] border border-white/5 shadow-2xl">
                <textarea 
                  value={prayerInput}
                  onChange={(e) => setPrayerInput(e.target.value)}
                  placeholder="Qual o seu clamor hoje? Desabafe seu coração aqui..."
                  className="w-full h-64 px-10 py-10 bg-transparent outline-none text-xl font-medium text-white placeholder:text-slate-700 resize-none no-scrollbar"
                />
              </div>
              <button 
                onClick={handlePrayerSubmit}
                disabled={!prayerInput.trim() || isTyping}
                className="w-full py-8 bg-amber-500 text-slate-950 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.5em] shadow-[0_20px_60px_rgba(251,191,36,0.2)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-20"
              >
                {isTyping ? (
                  <span className="flex items-center gap-3">
                    <div className="w-5 h-5 border-4 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                    Intercedendo...
                  </span>
                ) : (
                  <>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                    Apresentar Clamor
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto bg-transparent relative">
      <div className="px-10 pt-10 flex items-center justify-between">
         <button 
           onClick={() => setView('menu')}
           className="px-6 py-2.5 glass-8k rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-white transition-all flex items-center gap-2"
         >
           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
           Encerrar Aconselhamento
         </button>
         <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Conexão Segura</span>
         </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-12 space-y-10 no-scrollbar">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-4`}>
            <div className={`max-w-[85%] p-8 rounded-[3rem] shadow-2xl ${
              m.role === 'user' 
                ? 'bg-amber-500 text-slate-950 rounded-tr-none font-bold' 
                : 'glass-8k text-slate-200 rounded-tl-none border border-white/10 font-light text-lg leading-relaxed'
            }`}>
              <p className="whitespace-pre-wrap">{m.content}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="glass-8k p-6 rounded-[2rem] rounded-tl-none flex gap-3 items-center">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <div className="p-10">
        <div className="glass-8k rounded-[3.5rem] border border-white/10 p-4 space-y-4 shadow-[0_50px_100px_rgba(0,0,0,0.5)]">
          {isRecording && (
            <div className="flex items-center justify-center gap-4 py-2 animate-pulse text-rose-500 font-black uppercase tracking-[0.5em] text-[10px]">
              <div className="w-3 h-3 bg-rose-500 rounded-full shadow-[0_0_15px_#f43f5e]"></div>
              Escutando Sua Voz: {formatTime(recordingTime)}
            </div>
          )}
          
          <div className="flex gap-4">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isRecording ? "Capture sua inspiração..." : "Escreva sua dúvida ou envie um áudio..."}
              disabled={isRecording}
              className="flex-1 px-10 py-6 bg-white/5 border border-white/5 rounded-[2.5rem] focus:ring-2 focus:ring-amber-500/20 outline-none font-bold text-white placeholder:text-slate-600 transition-all"
            />
            
            <button 
              onClick={isRecording ? stopRecording : startRecording}
              className={`w-20 h-20 rounded-[2.5rem] flex items-center justify-center transition-all ${
                isRecording ? 'bg-rose-500 text-white animate-pulse' : 'glass-8k text-amber-500 hover:border-amber-500/40'
              } active:scale-90 shadow-xl`}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-20a3 3 0 00-3 3v8a3 3 0 006 0V5a3 3 0 00-3-3z" /></svg>
            </button>

            <button 
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="w-20 h-20 bg-amber-500 text-slate-950 rounded-[2.5rem] flex items-center justify-center disabled:opacity-20 active:scale-90 shadow-[0_15px_30px_rgba(251,191,36,0.3)]"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
