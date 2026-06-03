import React, { useState } from 'react';
import type { Quest } from '../../types';

interface QuestLogProps {
  isMobile?: boolean;
  bossHp: number;
  setBossHp: React.Dispatch<React.SetStateAction<number>>;
  bossDefeated: boolean;
  setBossDefeated: React.Dispatch<React.SetStateAction<boolean>>;
  quests: Quest[];
  setQuests: React.Dispatch<React.SetStateAction<Quest[]>>;
  addXp: (amount: number) => void;
  strikeBoss: (damage: number) => void;
}

export const QuestLog: React.FC<QuestLogProps> = ({
  isMobile = false,
  bossHp,
  bossDefeated,
  quests,
  setQuests,
  addXp,
  strikeBoss
}) => {
  // Selected quest for detail modal
  const [selectedQuestId, setSelectedQuestId] = useState<string | null>(null);
  const selectedQuest = quests.find(q => q.id === selectedQuestId);

  const handleStrike = () => {
    if (bossHp > 0) {
      const damage = Math.floor(Math.random() * 800) + 400;
      strikeBoss(damage);
    }
  };

  const handleSubTaskToggle = (questId: string, subTaskId: string) => {
    setQuests(prev => prev.map(q => {
      if (q.id === questId) {
        return {
          ...q,
          subTasks: q.subTasks.map(st => {
            if (st.id === subTaskId) return { ...st, done: !st.done };
            return st;
          })
        };
      }
      return q;
    }));
  };

  const handleCompleteQuest = (questId: string) => {
    const quest = quests.find(q => q.id === questId);
    if (quest) {
      addXp(quest.xp);
      strikeBoss(quest.xp * 2); // Completing quests deals double XP damage to the Boss!
    }
    setQuests(prev => prev.map(q => {
      if (q.id === questId) {
        return {
          ...q,
          subTasks: q.subTasks.map(st => ({ ...st, done: true }))
        };
      }
      return q;
    }));
  };

  // MOBILE LAYOUT
  if (isMobile) {
    return (
      <div className="p-4 space-y-6 select-none bg-background text-on-surface font-body-md min-h-full pb-20">
        
        {/* Boss Battle Window */}
        <div className="bg-[#C0C0C0] border-t border-l border-white border-r border-b border-[#333] p-1 mb-6">
          <div className="win95-titlebar flex justify-between items-center px-2 py-1 bg-gradient-to-r from-[#190064] to-[#2d009d] text-white font-code-sm text-xs font-bold">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[14px]">swords</span>
              <span>ACTIVE_BOSS.EXE</span>
            </div>
            <div className="flex gap-1">
              <span className="w-4 h-4 bg-win-gray border border-white/60 text-[9px] flex items-center justify-center text-win-black font-bold">X</span>
            </div>
          </div>
          <div className="p-4 bg-surface-container-low border border-[#808080] m-1">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-surface-container-highest border border-inset flex items-center justify-center relative overflow-hidden shrink-0">
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-80" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuACx4EccVhZxqzAl2kHIFsVjOLsfTem2g67NW7nYegl99up9NBdGdLVfioY1rD9rHURo9GMLNpbgVv9mgMB4mw6TaNn_vYv9FS7GnID4Wz86eXsLEpY_8XkGmhseY40t_h3rqntbareM_h1s7xW1W1f9zYExIFR9j9wE4J_NTcAx4Tdwo8isIZdVooYg8PBcBcNz8oKZ8GWgcohNmJeJFwmw_xBpIPDAlNpGObfafG4S2IDgsCzxnp3xAp_8TRW-qb9ab-oekPKV0W4')" }}
                ></div>
                <span className="material-symbols-outlined text-4xl text-error relative z-10 animate-pulse">rocket_launch</span>
              </div>
              <div>
                <h2 className="font-headline-os-mobile text-headline-os-mobile text-primary drop-shadow-[0_0_8px_rgba(255,173,227,0.6)] font-bold">
                  {bossDefeated ? 'MVP Launched!' : 'Launch Startup'}
                </h2>
                <p className="font-code-sm text-xs text-secondary-fixed-dim font-bold">LVL 99 MEGA-BOSS</p>
              </div>
            </div>
            
            <div className="mb-2">
              <div className="flex justify-between font-code-sm text-xs mb-1 text-on-surface">
                <span>HP (Progress)</span>
                <span>{bossHp} / 10,000</span>
              </div>
              <div className="h-4 border border-inset bg-black w-full relative overflow-hidden p-[1px]">
                <div 
                  className="h-full bg-error transition-all duration-300 shadow-[0_0_10px_rgba(255,180,171,0.5)]"
                  style={{ width: `${(bossHp / 10000) * 100}%` }}
                ></div>
              </div>
            </div>
            <button 
              onClick={handleStrike}
              disabled={bossDefeated}
              className="w-full mt-4 bg-black border border-primary text-primary font-code-sm text-xs py-2 hover:bg-surface-bright active:translate-y-px transition-all shadow-[0_0_10px_rgba(255,173,227,0.3)] disabled:opacity-50"
            >
              {bossDefeated ? 'BOSS DEFEATED' : 'ATTACK (DEPLOY MVP)'}
            </button>
          </div>
        </div>

        {/* Main Quests Window */}
        <div className="bg-[#C0C0C0] border-t border-l border-white border-r border-b border-[#333] p-1">
          <div className="win95-titlebar flex justify-between items-center px-2 py-1 bg-gradient-to-r from-[#190064] to-[#2d009d] text-white font-code-sm text-xs font-bold">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[14px]">save</span>
              <span>MAIN_QUESTS.DIR</span>
            </div>
            <div className="flex gap-1">
              <span className="w-4 h-4 bg-win-gray border border-white/60 text-[9px] flex items-center justify-center text-win-black font-bold">X</span>
            </div>
          </div>
          <div className="bg-surface border border-inset m-1 p-2 space-y-2 max-h-[350px] overflow-y-auto os-scrollbar">
            {quests.map(q => {
              const allDone = q.subTasks.every(st => st.done);
              return (
                <div 
                  key={q.id}
                  onClick={() => setSelectedQuestId(q.id)}
                  className={`flex items-center justify-between p-3 border border-inset bg-surface-container-low hover:bg-surface-bright cursor-pointer ${allDone ? 'opacity-65' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-secondary-fixed-dim">{q.icon}</span>
                    <div>
                      <div className={`font-code-sm text-[12px] font-bold text-on-surface ${allDone ? 'line-through' : ''}`}>{q.title}</div>
                      <div className="text-[10px] text-on-surface-variant font-code-sm">Diff: {q.stars >= 3 ? 'HARD' : 'EASY'}</div>
                    </div>
                  </div>
                  <div className="bg-black text-secondary border border-secondary px-2 py-1 font-code-sm text-[10px] shrink-0">
                    +{q.xp} XP
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Simulated Quest Detail Modal on Mobile */}
        {selectedQuest && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100000] p-4">
            <div className="bg-[#C0C0C0] border-t border-l border-white border-r border-b border-[#333] p-1 w-full max-w-sm">
              <div className="win95-titlebar flex justify-between items-center px-2 py-1 bg-gradient-to-r from-[#190064] to-[#2d009d] text-white font-code-sm text-xs font-bold">
                <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[14px]">terminal</span>Details.exe</span>
                <button onClick={() => setSelectedQuestId(null)} className="w-4 h-4 bg-win-gray border border-white/60 text-[10px] font-bold text-black flex items-center justify-center">X</button>
              </div>
              <div className="bg-surface p-4 border border-inset flex flex-col gap-4">
                <h3 className="font-headline-os-mobile text-headline-os-mobile text-primary font-bold">{selectedQuest.title}</h3>
                <p className="font-body-sm text-xs text-on-surface-variant leading-tight">{selectedQuest.desc}</p>
                <div className="space-y-2">
                  <h4 className="font-code-sm text-xs text-secondary-fixed-dim font-bold">SUB-TASKS:</h4>
                  {selectedQuest.subTasks.map(st => (
                    <label key={st.id} className="flex items-center gap-2 cursor-pointer p-1 hover:bg-surface-bright">
                      <input 
                        type="checkbox" checked={st.done}
                        onChange={() => handleSubTaskToggle(selectedQuest.id, st.id)}
                        className="form-checkbox bg-surface-container-lowest border-outline text-primary rounded-none focus:ring-0 w-4 h-4"
                      />
                      <span className={`font-body-sm text-[13px] text-on-surface ${st.done ? 'line-through opacity-50' : ''}`}>{st.title}</span>
                    </label>
                  ))}
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <span className="font-code-sm text-xs text-secondary font-bold">Reward: +{selectedQuest.xp} XP</span>
                  <button 
                    onClick={() => { handleCompleteQuest(selectedQuest.id); setSelectedQuestId(null); }}
                    className="bg-[#C0C0C0] border border-white border-r border-b border-[#333] text-black font-code-sm text-xs py-1 px-4 active:translate-y-px"
                  >
                    Complete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    );
  }

  // DESKTOP LAYOUT
  return (
    <div className="p-4 space-y-6 select-none bg-background text-on-surface font-body-md min-h-full">
      {/* SECTION: Boss Battle */}
      <section className="bg-surface-container border border-outline p-[2px] shadow-[8px_8px_0_rgba(0,0,0,0.4)]">
        {/* Title Bar */}
        <div className="bg-gradient-to-r from-[#2d009d] to-[#190064] flex justify-between items-center px-2 py-1 mb-[2px]">
          <h2 className="font-headline-os text-[12px] text-white tracking-widest uppercase font-bold drop-shadow-md">
            CURRENT_OBJECTIVE.EXE
          </h2>
          <div className="flex gap-1">
            <span className="w-4 h-4 bg-[#C0C0C0] border border-white/60 text-[9px] flex items-center justify-center text-win-black font-bold">X</span>
          </div>
        </div>
        
        {/* Window Content */}
        <div className="bg-surface border border-inset p-4 md:p-6 flex flex-col md:flex-row gap-6 items-center">
          {/* Boss Sprite/Image Area */}
          <div className="w-32 h-32 md:w-48 md:h-48 shrink-0 bg-surface-container-lowest border border-inset flex items-center justify-center relative overflow-hidden group">
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-100 transition-opacity mix-blend-screen" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuACx4EccVhZxqzAl2kHIFsVjOLsfTem2g67NW7nYegl99up9NBdGdLVfioY1rD9rHURo9GMLNpbgVv9mgMB4mw6TaNn_vYv9FS7GnID4Wz86eXsLEpY_8XkGmhseY40t_h3rqntbareM_h1s7xW1W1f9zYExIFR9j9wE4J_NTcAx4Tdwo8isIZdVooYg8PBcBcNz8oKZ8GWgcohNmJeJFwmw_xBpIPDAlNpGObfafG4S2IDgsCzxnp3xAp_8TRW-qb9ab-oekPKV0W4')" }}
            ></div>
            <span className="material-symbols-outlined text-[64px] text-error drop-shadow-[0_0_12px_rgba(255,180,171,0.8)] relative z-10 animate-pulse">rocket_launch</span>
          </div>

          <div className="flex-grow w-full flex flex-col gap-4">
            <div>
              <div className="flex justify-between items-end mb-2">
                <h3 className="font-display-lg text-error drop-shadow-[0_0_8px_rgba(255,180,171,0.5)] uppercase tracking-tight text-2xl md:text-4xl">
                  {bossDefeated ? 'Startup Launched!' : 'Launch Startup'}
                </h3>
                <span className="font-code-sm text-code-sm text-on-surface-variant uppercase font-bold">
                  {bossDefeated ? 'LVL 99 SLAYED' : 'Lv. 99 Boss'}
                </span>
              </div>
              <p className="font-code-sm text-code-sm text-on-surface-variant mb-4">
                {bossDefeated 
                  ? 'Congratulations! The startup was successfully launched, and your MVP is now live in the wilderness.'
                  : 'Complete MVP development and secure first 100 beta testers to defeat this entity.'}
              </p>
            </div>

            {/* HP Bar */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between font-code-sm text-code-sm text-primary uppercase">
                <span>HP (Progress)</span>
                <span>{bossHp} / 10,000</span>
              </div>
              <div className="w-full h-8 bg-surface-container-lowest border border-inset relative overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-error border-r-2 border-white/50 shadow-[0_0_15px_theme(colors.error)] transition-all duration-300"
                  style={{ width: `${(bossHp / 10000) * 100}%` }}
                >
                  <div className="absolute top-0 left-0 w-full h-1/2 bg-white/20"></div>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-2">
              <span className="font-code-sm text-[10px] text-on-surface-variant">
                {bossDefeated ? '* Objective completed successfully.' : '* Log progress or work sessions to strike.'}
              </span>
              <button 
                onClick={handleStrike}
                disabled={bossDefeated}
                className="bg-black border border-primary text-primary font-code-sm text-code-sm px-4 py-2 uppercase tracking-wider hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(255,173,227,0.4)] transition-all active:scale-95 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-sm">swords</span> Strike (Log Work)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Quest Lists Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Column 1: Main Quests */}
        <div className="bg-surface-container border border-outline p-[2px] flex flex-col h-full">
          <div className="bg-surface-variant flex justify-between items-center px-2 py-1 mb-[2px] border-b border-surface-container-lowest">
            <h2 className="font-code-sm text-code-sm text-on-surface uppercase font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-primary">folder</span> Main_Quests.sys
            </h2>
          </div>
          <div className="bg-surface border border-inset p-2 flex-grow flex flex-col gap-2 overflow-y-auto max-h-[400px] os-scrollbar">
            {quests.filter(q => q.category === 'main').map(q => {
              const allDone = q.subTasks.every(st => st.done);
              return (
                <div 
                  key={q.id}
                  onClick={() => setSelectedQuestId(q.id)}
                  className={`bg-surface-container-low border border-surface-container-lowest p-2 hover:bg-surface-bright transition-colors cursor-pointer group ${
                    selectedQuestId === q.id ? 'border-primary bg-surface-bright' : ''
                  } ${allDone ? 'opacity-60' : ''}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-tertiary-container group-hover:drop-shadow-[0_0_5px_rgba(152,137,255,0.5)]">{q.icon}</span>
                      <span className={`font-body-md text-body-sm font-semibold text-on-surface ${allDone ? 'line-through' : ''}`}>
                        {q.title}
                      </span>
                    </div>
                    <span className="font-code-sm text-[10px] text-primary flex items-center shrink-0">+{q.xp} XP</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: q.stars }).map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-sm text-secondary-fixed fill-current">star</span>
                      ))}
                    </div>
                    <span className="bg-tertiary-container text-on-tertiary-container font-code-sm text-[9px] px-1 uppercase shrink-0">
                      {q.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 2: Side Quests */}
        <div className="bg-surface-container border border-outline p-[2px] flex flex-col h-full">
          <div className="bg-surface-variant flex justify-between items-center px-2 py-1 mb-[2px] border-b border-surface-container-lowest">
            <h2 className="font-code-sm text-code-sm text-on-surface uppercase font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-secondary-fixed">list_alt</span> Side_Quests.sys
            </h2>
          </div>
          <div className="bg-surface border border-inset p-2 flex-grow flex flex-col gap-2 overflow-y-auto max-h-[400px] os-scrollbar">
            {quests.filter(q => q.category === 'side').map(q => {
              const allDone = q.subTasks.every(st => st.done);
              return (
                <div 
                  key={q.id}
                  onClick={() => setSelectedQuestId(q.id)}
                  className={`bg-surface-container-low border border-surface-container-lowest p-2 hover:bg-surface-bright transition-colors cursor-pointer group ${
                    selectedQuestId === q.id ? 'border-primary bg-surface-bright' : ''
                  } ${allDone ? 'opacity-60' : ''}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary-fixed group-hover:drop-shadow-[0_0_5px_rgba(99,247,255,0.5)]">{q.icon}</span>
                      <span className={`font-body-md text-body-sm font-semibold text-on-surface ${allDone ? 'line-through' : ''}`}>
                        {q.title}
                      </span>
                    </div>
                    <span className="font-code-sm text-[10px] text-primary flex items-center shrink-0">+{q.xp} XP</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: q.stars }).map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-sm text-secondary-fixed fill-current">star</span>
                      ))}
                    </div>
                    <span className="bg-surface-bright text-on-surface-variant border border-outline-variant font-code-sm text-[9px] px-1 uppercase shrink-0">
                      {q.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 3: Daily Quests */}
        <div className="bg-surface-container border border-outline p-[2px] flex flex-col h-full">
          <div className="bg-surface-variant flex justify-between items-center px-2 py-1 mb-[2px] border-b border-surface-container-lowest">
            <h2 className="font-code-sm text-code-sm text-on-surface uppercase font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-primary-container">event_repeat</span> Dailies.bat
            </h2>
          </div>
          <div className="bg-surface border border-inset p-2 flex-grow flex flex-col gap-2 overflow-y-auto max-h-[400px] os-scrollbar">
            {quests.filter(q => q.category === 'daily').map(q => {
              const allDone = q.subTasks.every(st => st.done);
              return (
                <div 
                  key={q.id}
                  onClick={() => setSelectedQuestId(q.id)}
                  className={`bg-surface-container-low border border-surface-container-lowest p-2 hover:bg-surface-bright transition-colors cursor-pointer group ${
                    selectedQuestId === q.id ? 'border-primary bg-surface-bright' : ''
                  } ${allDone ? 'opacity-60' : ''}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary-container group-hover:drop-shadow-[0_0_5px_rgba(255,173,227,0.5)]">{q.icon}</span>
                      <span className={`font-body-md text-body-sm font-semibold text-on-surface ${allDone ? 'line-through' : ''}`}>
                        {q.title}
                      </span>
                    </div>
                    <span className="font-code-sm text-[10px] text-primary flex items-center shrink-0">+{q.xp} XP</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: q.stars }).map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-sm text-secondary-fixed fill-current">star</span>
                      ))}
                    </div>
                    <span className="bg-surface-bright text-on-surface-variant border border-outline-variant font-code-sm text-[9px] px-1 uppercase shrink-0">
                      {q.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </section>

      {/* Simulated Absolute Quest Detail Modal on Desktop */}
      {selectedQuest && (
        <div className="absolute top-[55%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[450px] z-[60]">
          <div className="bg-surface-container border border-outline p-[2px] shadow-[12px_12px_0_rgba(0,0,0,0.6)]">
            {/* Title Bar */}
            <div className="bg-gradient-to-r from-[#2d009d] to-[#190064] flex justify-between items-center px-2 py-1 mb-[2px]">
              <h2 className="font-code-sm text-code-sm text-white tracking-widest uppercase flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">terminal</span> Quest_Details.exe
              </h2>
              <div className="flex gap-1">
                <button 
                  onClick={() => setSelectedQuestId(null)}
                  className="w-5 h-5 bg-[#C0C0C0] border border-white flex items-center justify-center font-code-sm text-black cursor-pointer hover:bg-error hover:text-white"
                >
                  X
                </button>
              </div>
            </div>
            {/* Content */}
            <div className="bg-surface border border-inset p-4 flex flex-col gap-4">
              <div className="flex gap-4 items-start border-b border-surface-container-lowest pb-4">
                <div className="w-12 h-12 bg-surface-container-lowest border border-inset flex items-center justify-center text-tertiary-container text-2xl drop-shadow-[0_0_5px_rgba(152,137,255,0.5)]">
                  <span className="material-symbols-outlined">{selectedQuest.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-headline-os text-headline-os-mobile text-on-surface mb-1 font-bold">{selectedQuest.title}</h3>
                  <p className="font-code-sm text-code-sm text-on-surface-variant">{selectedQuest.desc}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="font-code-sm text-code-sm uppercase text-secondary-fixed font-bold">Sub-Tasks:</h4>
                {selectedQuest.subTasks.map(st => (
                  <label key={st.id} className="flex items-center gap-2 cursor-pointer hover:bg-surface-bright p-1">
                    <input 
                      type="checkbox" checked={st.done}
                      onChange={() => handleSubTaskToggle(selectedQuest.id, st.id)}
                      className="form-checkbox bg-surface-container-lowest border-outline text-primary rounded-none focus:ring-0 w-4 h-4"
                    />
                    <span className={`font-body-md text-body-sm text-on-surface ${st.done ? 'line-through opacity-50' : ''}`}>{st.title}</span>
                  </label>
                ))}
              </div>
              <div className="mt-4 flex justify-between items-center">
                <span className="font-code-sm text-[11px] text-secondary font-bold">Reward: +{selectedQuest.xp} XP</span>
                <button 
                  onClick={() => handleCompleteQuest(selectedQuest.id)}
                  disabled={selectedQuest.subTasks.every(st => st.done)}
                  className="bg-[#C0C0C0] border border-white border-r border-b border-[#333] px-6 py-2 font-code-sm text-code-sm uppercase text-black hover:text-primary transition-colors active:translate-y-px disabled:opacity-50"
                >
                  Complete Quest
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
