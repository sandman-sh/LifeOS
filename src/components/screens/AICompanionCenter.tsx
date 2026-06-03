import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../../types';

interface AICompanionCenterProps {
  isMobile?: boolean;
  happiness: number;
  setHappiness: React.Dispatch<React.SetStateAction<number>>;
  energy: number;
  setEnergy: React.Dispatch<React.SetStateAction<number>>;
  xp: number; // Companion XP
  setXp: React.Dispatch<React.SetStateAction<number>>;
  chatLog: ChatMessage[];
  setChatLog: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  addXp: (amount: number) => void; // Add Player XP
}

export const AICompanionCenter: React.FC<AICompanionCenterProps> = ({
  isMobile = false,
  happiness,
  setHappiness,
  energy,
  setEnergy,
  xp,
  setXp,
  chatLog,
  setChatLog,
  addXp
}) => {
  const [inputValue, setInputValue] = useState('');
  const logEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatLog]);

  const handleFeed = () => {
    setHappiness(h => Math.min(h + 5, 100));
    setXp(x => {
      const nextXp = x + 50;
      if (nextXp >= 1042) {
        // companion level up!
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setChatLog(prev => [
          ...prev,
          { sender: 'SYSTEM', time: timeStr, text: 'DRAGON_V2 COMPANION UPGRADED TO LEVEL 17!' }
        ]);
        return nextXp - 1042;
      }
      return nextXp;
    });
    addXp(100); // Feed rewards player 100 XP!
  };

  const handleRest = () => {
    setEnergy(e => Math.min(e + 15, 100));
    setHappiness(h => Math.min(h + 3, 100));
    addXp(50); // Rest rewards player 50 XP!
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      sender: 'USER',
      time: timeStr,
      text: inputValue
    };

    setChatLog(prev => [...prev, userMsg]);
    setInputValue('');

    // Generate dynamic coach responses
    setTimeout(() => {
      let coachReply = '';
      const lower = inputValue.toLowerCase();
      
      if (lower.includes('status') || lower.includes('dragon') || lower.includes('pet')) {
        coachReply = `Entity Dragon_V2 status is nominal. Happiness is at ${happiness}%, Energy is at ${energy}%. Keep coding to unlock more abilities!`;
      } else if (lower.includes('break') || lower.includes('rest') || lower.includes('sleep')) {
        setHappiness(h => Math.min(h + 5, 100));
        setEnergy(e => Math.min(e + 10, 100));
        addXp(30);
        coachReply = "Initiating core coolant sequence. Focus levels stabilizing. Happiness increased by 5%. Great choice, Architect.";
      } else if (lower.includes('feed') || lower.includes('snack') || lower.includes('coffee')) {
        handleFeed();
        coachReply = "Dragon_V2 fed! XP increased by 50. Digital serotonin levels peaking.";
      } else {
        const coachReplies = [
          "Focus on the MVP. Avoid auxiliary distractions.",
          "Grind never stops. Keep writing code and deploying servers.",
          "Warning: Unregistered command. Executing productivity enhancement sequence.",
          "Your current keystroke frequency is optimal. Maintain this momentum.",
          "Remember: Beautiful code is modular, and clean code is robust."
        ];
        coachReply = coachReplies[Math.floor(Math.random() * coachReplies.length)];
      }

      const coachMsg: ChatMessage = {
        sender: 'COACH',
        time: timeStr,
        text: coachReply
      };
      setChatLog(prev => [...prev, coachMsg]);
    }, 1000);
  };

  // MOBILE LAYOUT
  if (isMobile) {
    return (
      <div className="p-4 space-y-4 select-none bg-background text-on-surface font-body-md min-h-full pb-20">
        
        {/* Companion Status Window */}
        <div className="bg-surface-container-high border-t border-l border-white border-r border-b border-[#4a4a4a] flex flex-col relative w-full max-w-md mx-auto p-[2px]">
          {/* Title Bar */}
          <div className="bg-gradient-to-r from-[#4200db] to-[#190064] px-2 py-1 flex justify-between items-center text-white font-code-sm text-xs font-bold">
            <div>DRAGON_COMPANION.EXE</div>
            <div className="flex gap-1">
              <button className="w-4 h-4 bg-[#c0c0c0] border border-white flex items-center justify-center text-black text-[9px] font-bold">X</button>
            </div>
          </div>
          {/* Content */}
          <div className="bg-surface-container-low p-3">
            <div className="flex flex-col items-center gap-4">
              {/* Circular Dragon Box */}
              <div className="w-40 h-40 rounded-full border-2 border-secondary-fixed-dim shadow-[0_0_12px_rgba(0,220,229,0.6)] overflow-hidden relative group shrink-0">
                <div className="absolute inset-0 bg-[#00dce5]/10 animate-pulse"></div>
                <img 
                  alt="AI Dragon Companion" 
                  className="w-full h-full object-cover mix-blend-screen scale-110" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_5guPqcRyq5ad39vzt3n7_4BSv57JjEoEk6fOKIx4DmkHk7XsLER-p9N3-KqJ-6CGaRA3AOB-sBoKMmrOgfoIEHtNSWZNqMvkVQYQQZDrVbP4K6O-Vvw-Ml8UoIR4Dybz4AISep7SgICyVbhG62AdSrYMLjnl21qXkvSMzouXED5aIBZnKd_H5zgrUxbqq9JVgR_8yzxaMAtK079BBRok7BmxVoMKFo1qJ5ZANrcIQQF0A9OjYAlXHlJiCFYPtVbl9G16dtEB0-WE" 
                />
              </div>
              {/* Meters */}
              <div className="w-full space-y-3 font-code-sm text-xs uppercase font-bold">
                <div>
                  <div className="flex justify-between text-primary mb-1">
                    <span>Happiness Level</span>
                    <span>{happiness}%</span>
                  </div>
                  <div className="h-4 w-full bg-surface-dim border border-inset relative overflow-hidden p-0.5">
                    <div className="h-full bg-primary-container shadow-[0_0_12px_#ffade3]" style={{ width: `${happiness}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-secondary-fixed-dim mb-1">
                    <span>System Energy</span>
                    <span>{energy}%</span>
                  </div>
                  <div className="h-4 w-full bg-surface-dim border border-inset relative overflow-hidden p-0.5">
                    <div className="h-full bg-secondary-fixed shadow-[0_0_12px_#63f7ff]" style={{ width: `${energy}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Companion Actions */}
            <div className="flex gap-2 mt-4">
              <button onClick={handleFeed} className="flex-1 win95-btn py-1 font-code-sm text-xs font-bold text-black bg-[#C0C0C0] border border-white">FEED</button>
              <button onClick={handleRest} className="flex-1 win95-btn py-1 font-code-sm text-xs font-bold text-black bg-[#C0C0C0] border border-white">REST</button>
            </div>
          </div>
        </div>

        {/* Terminal Chat Interface */}
        <div className="bg-surface-container-highest border-t border-l border-white border-r border-b border-[#4a4a4a] flex flex-col max-w-md mx-auto w-full p-[2px]">
          <div className="bg-surface-variant px-2 py-1 flex justify-between items-center text-on-surface font-code-sm text-xs font-bold border-b border-outline-variant">
            <div>TERMINAL_COACH.SH</div>
          </div>
          <div className="p-2 bg-[#0a0508] border border-inset border-[#4a4a4a] h-48 overflow-y-auto terminal-scroll font-code-sm text-[11px] flex flex-col gap-2.5 max-h-[220px] os-scrollbar">
            {chatLog.map((chat, idx) => {
              if (chat.sender === 'SYSTEM') {
                return (
                  <div key={idx} className="text-secondary-fixed-dim border-b border-white/5 pb-1 font-semibold leading-tight">
                    &gt; {chat.text}
                  </div>
                );
              }
              const isCoach = chat.sender === 'COACH';
              return (
                <div key={idx} className="flex flex-col gap-0.5 leading-snug">
                  <span className={`${isCoach ? 'text-primary' : 'text-secondary-fixed'} opacity-75 text-[9px]`}>
                    {isCoach ? `SYSTEM_COACH [${chat.time}]` : `USER [${chat.time}]`}:
                  </span>
                  <span className="text-on-surface">{chat.text}</span>
                </div>
              );
            })}
            <div ref={logEndRef} />
          </div>
          <form onSubmit={handleSendMessage} className="p-2 bg-surface-container-low flex gap-2 border-t border-outline-variant items-center">
            <span className="font-code-sm text-xs text-primary font-bold">&gt;_</span>
            <input 
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              className="flex-1 bg-[#0a0508] text-secondary-fixed-dim font-code-sm text-xs border border-inset p-1 focus:outline-none focus:border-secondary-fixed-dim" 
              placeholder="Type command..." 
              type="text"
            />
            <button 
              type="submit"
              className="bg-[#c0c0c0] text-black font-code-sm text-xs px-3 py-1.5 border border-white border-r border-b border-[#333] active:translate-y-px font-bold flex items-center shrink-0"
            >
              Run
            </button>
          </form>
        </div>

      </div>
    );
  }

  // DESKTOP LAYOUT
  return (
    <div className="p-4 space-y-6 select-none bg-background text-on-surface font-body-md min-h-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-margin items-start">
        
        {/* Left Column (Dragon V2 and Subsystems) - Spans 8 columns */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Main Dragon Box */}
          <div className="bg-surface-container border border-outline p-[2px] shadow-[4px_4px_0_var(--tw-colors-surface-container-highest)]">
            <div className="title-bar-active px-2 py-1 flex justify-between items-center text-white font-code-sm text-[12px] bg-gradient-to-r from-[#2d009d] to-[#003739]">
              <span className="font-bold tracking-widest uppercase">C:\COMPANION\DRAGON_V2.exe</span>
              <div className="flex gap-1">
                <span className="w-4 h-4 bg-win-gray border border-white/60 text-[9px] flex items-center justify-center text-win-black font-bold">X</span>
              </div>
            </div>
            
            <div className="p-window-padding flex-1 flex flex-col relative bg-surface-container-lowest border border-inset m-1 overflow-hidden min-h-[350px]">
              {/* Background Dragon image */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-85" 
                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCTRkNK-t9-1o8zUrTANaREaRt_Msx8-inB2M6nbozxeo2MbeKEabPpCzSjInbjd-DYByZP3Ax13007d18aMHhcjFjpmfmNaZLXQ-doUph79BIRz2wsy1gkhkplUFzyruZwES6jrnmqwhTta14UsCyJ--AXG5EVXML5ip_ZNTAvqqtUc7RPhWtIBteAsFlnljbyq4yUfwWqmNPBO0SdUmo1yHzSSsGKpaTGTL5YkQZ_LSSUoL6n_h6nTP7aO52XpaBoJKXAODn9fBN0')` }}
              ></div>
              
              <div className="relative z-10 flex justify-between p-4">
                <div className="flex flex-col gap-2">
                  <div className="bg-background/80 backdrop-blur-sm border border-secondary-fixed p-2 flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary-fixed text-[18px]">favorite</span>
                    <span className="font-code-sm text-[11px] text-secondary-fixed uppercase tracking-wider neon-glow-secondary font-bold">
                      Happiness: {happiness}%
                    </span>
                  </div>
                  <div className="bg-background/80 backdrop-blur-sm border border-primary p-2 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]">bolt</span>
                    <span className="font-code-sm text-[11px] text-primary uppercase tracking-wider neon-glow-primary font-bold">
                      Energy: {energy}%
                    </span>
                  </div>
                </div>
                
                <div className="bg-background/80 backdrop-blur-sm border border-tertiary-container p-2 h-fit flex flex-col items-end">
                  <span className="font-code-sm text-[10px] text-on-surface-variant uppercase">Entity Level</span>
                  <span className="font-headline-os text-headline-os text-tertiary-container neon-glow-primary font-bold">LVL 16</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="absolute top-[120px] left-4 z-20 flex flex-col gap-2">
                <button 
                  onClick={handleFeed}
                  className="bg-black/80 hover:bg-black border border-primary text-primary font-code-sm text-[10px] py-1.5 px-3 uppercase tracking-wider transition-all"
                >
                  Feed Dragon (+100 XP)
                </button>
                <button 
                  onClick={handleRest}
                  className="bg-black/80 hover:bg-black border border-secondary text-secondary font-code-sm text-[10px] py-1.5 px-3 uppercase tracking-wider transition-all"
                >
                  Let Rest (+50 XP)
                </button>
              </div>

              <div className="absolute bottom-4 left-4 right-4 bg-surface-container-highest/90 backdrop-blur-md border border-outline p-3">
                <p className="font-code-sm text-code-sm text-secondary-fixed mb-1 font-bold">
                  &gt; CURRENT_STATUS: "Awaiting next task sequence. System nominal."
                </p>
                <div className="w-full bg-surface-container-lowest h-2 border border-inset">
                  <div 
                    className="bg-primary h-full shadow-[0_0_8px_rgba(255,173,227,0.8)] transition-all duration-500" 
                    style={{ width: `${(xp / 1042) * 100}%` }}
                  ></div>
                </div>
                <p className="font-code-sm text-[10px] text-on-surface-variant mt-1 text-right">XP TO NEXT LEVEL: {1042 - xp}</p>
              </div>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container border border-outline p-[2px] flex flex-col">
              <div className="bg-surface-variant px-2 py-1 text-on-surface font-code-sm text-[11px] border-b border-outline-variant font-bold">
                MOTIVATIONAL_SUBSYSTEM
              </div>
              <div className="p-4 flex flex-col justify-center items-center bg-surface-container-lowest m-1 border border-inset h-28">
                <span className="font-headline-os text-[16px] text-primary neon-glow-primary text-center font-bold">"GRIND NEVER STOPS."</span>
                <span className="font-code-sm text-[10px] text-secondary-fixed mt-2 opacity-70">Uptime: 24h 03m</span>
              </div>
            </div>

            <div className="bg-surface-container border border-outline p-[2px] flex flex-col">
              <div className="bg-surface-variant px-2 py-1 text-on-surface font-code-sm text-[11px] border-b border-outline-variant font-bold">
                SYNC_RATE
              </div>
              <div className="p-4 flex gap-4 items-center bg-surface-container-lowest m-1 border border-inset h-28">
                <div className="w-14 h-14 rounded-full border-4 border-secondary-fixed flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(0,220,229,0.5)]">
                  <span className="font-headline-os text-sm text-secondary-fixed font-bold">88%</span>
                </div>
                <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                  <div className="flex justify-between font-code-sm text-[10px] text-on-surface-variant">
                    <span>Focus</span> <span className="font-bold">High</span>
                  </div>
                  <div className="w-full bg-surface-container h-1">
                    <div className="bg-secondary-fixed h-full w-[90%]"></div>
                  </div>
                  <div className="flex justify-between font-code-sm text-[10px] text-on-surface-variant">
                    <span>Tasks</span> <span className="font-bold">4/5</span>
                  </div>
                  <div className="w-full bg-surface-container h-1">
                    <div className="bg-primary h-full w-[80%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Terminal Chat Coach Panel) - Spans 4 columns */}
        <div className="lg:col-span-4 h-[490px] flex flex-col bg-surface-container border border-outline p-[2px] shadow-md">
          <div className="bg-surface-variant px-2 py-1 flex justify-between items-center text-on-surface font-code-sm text-[11px] border-b border-outline-variant font-bold">
            <span className="text-secondary-fixed">PRODUCTIVITY_COACH.exe</span>
            <div className="flex gap-1">
              <span className="w-4 h-4 bg-win-gray border border-white/60 text-[9px] flex items-center justify-center text-win-black font-bold">X</span>
            </div>
          </div>
          
          <div className="flex-1 bg-surface-container-lowest m-1 border border-inset p-3 overflow-y-auto font-code-sm text-[12px] flex flex-col gap-3 max-h-[380px] os-scrollbar">
            {chatLog.map((chat, idx) => {
              if (chat.sender === 'SYSTEM') {
                return (
                  <div key={idx} className="text-secondary-fixed-dim border-b border-white/5 pb-1 font-semibold leading-tight">
                    &gt; {chat.text}
                  </div>
                );
              }
              const isCoach = chat.sender === 'COACH';
              return (
                <div key={idx} className="flex flex-col gap-0.5 leading-snug">
                  <span className={`${isCoach ? 'text-primary' : 'text-secondary-fixed'} opacity-75 text-[10px]`}>
                    {isCoach ? `SYSTEM_COACH [${chat.time}]` : `USER [${chat.time}]`}:
                  </span>
                  <span className="text-on-surface">{chat.text}</span>
                </div>
              );
            })}
            <div ref={logEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-2 m-1 mt-0 bg-surface-dim border border-inset flex items-center gap-2">
            <span className="font-code-sm text-sm text-primary font-bold">&gt;_</span>
            <input 
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              className="bg-transparent border-none outline-none flex-1 font-code-sm text-xs text-on-surface focus:ring-0 p-1 placeholder:opacity-40" 
              placeholder="ENTER COMMAND..." 
              type="text"
            />
            <button 
              type="submit"
              className="bg-background border border-primary text-primary px-3 py-1 font-code-sm text-[11px] uppercase hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-[0_0_8px_rgba(255,173,227,0.5)] active:translate-y-px shrink-0"
            >
              Execute
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
