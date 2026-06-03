import React from 'react';
import type { Habit, Project } from '../../types';

interface DashboardProps {
  isMobile?: boolean;
  xp: number;
  setXp: React.Dispatch<React.SetStateAction<number>>;
  level: number;
  setLevel: React.Dispatch<React.SetStateAction<number>>;
  sp: number;
  setSp: React.Dispatch<React.SetStateAction<number>>;
  str: number;
  setStr: React.Dispatch<React.SetStateAction<number>>;
  intel: number;
  setIntel: React.Dispatch<React.SetStateAction<number>>;
  foc: number;
  setFoc: React.Dispatch<React.SetStateAction<number>>;
  coffeeCount: number;
  setCoffeeCount: React.Dispatch<React.SetStateAction<number>>;
  focusPotionCount: number;
  setFocusPotionCount: React.Dispatch<React.SetStateAction<number>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  missions: any[];
  setMissions: React.Dispatch<React.SetStateAction<any[]>>;
  habits: Habit[];
  addXp: (amount: number) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  isMobile = false,
  xp,
  setXp,
  level,
  str,
  setStr,
  intel,
  setIntel,
  foc,
  setFoc,
  coffeeCount,
  setCoffeeCount,
  focusPotionCount,
  setFocusPotionCount,
  projects,
  setProjects,
  missions,
  setMissions,
  habits,
  addXp
}) => {

  const handleMissionToggle = (id: number) => {
    setMissions(prev => prev.map(m => {
      if (m.id === id) {
        const nextDone = !m.done;
        if (nextDone) {
          if (m.type === 'XP') addXp(m.xp || 0);
          if (m.type === 'STR') setStr(s => Math.min(s + (m.value || 5), 100));
        } else {
          if (m.type === 'XP') setXp(x => Math.max(x - (m.xp || 0), 0));
          if (m.type === 'STR') setStr(s => Math.max(s - (m.value || 5), 0));
        }
        return { ...m, done: nextDone };
      }
      return m;
    }));
  };

  const handleUseCoffee = () => {
    if (coffeeCount > 0) {
      setCoffeeCount(c => c - 1);
      setFoc(f => Math.min(f + 15, 100));
    } else {
      alert("No Coffee left in inventory!");
    }
  };

  const handleUseFocusPotion = () => {
    if (focusPotionCount > 0) {
      setFocusPotionCount(p => p - 1);
      setIntel(i => Math.min(i + 10, 100));
      setFoc(f => Math.min(f + 10, 100));
    } else {
      alert("No Focus Potions left in inventory!");
    }
  };

  const handleTrainStat = (statName: 'STR' | 'INT' | 'FOC') => {
    if (statName === 'STR') setStr(s => Math.min(s + 5, 100));
    if (statName === 'INT') setIntel(i => Math.min(i + 5, 100));
    if (statName === 'FOC') setFoc(f => Math.min(f + 5, 100));
  };

  const addCampaign = () => {
    const name = prompt("Enter new campaign title:");
    if (!name) return;
    const newProj: Project = {
      id: `p-${Date.now()}`,
      title: name,
      progress: 0,
      dueDate: 'ASAP',
      xpReward: 300,
      status: 'IN_PROGRESS',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpxwIT-ZHVOj_UC8VOK4AyJJFsheeF3n4YhSIBtUvfocO7r6KQp3PuGg63zbbLMlFYvB9GZu3vcJV81IJKCLsgESF8Q-dyw3aNqckzb73fxzDdUjmwfK6XhAR7kfqgcNAjrsLbbcGm_mQszzu9atPL0_7Q5TGnLntFVKaNi97oMVF6lPcriC4mzm3JR8ppX7gtBElY9tfIegSD-IwJ6Fb-J4lfHPaMpHeWyJNeeIkXQ8hTNxqH33MmvqSawpytwDONc_Qd2GHpZurw',
      rotation: Math.floor(Math.random() * 6) - 3
    };
    setProjects(prev => [...prev, newProj]);
  };

  const activeMissionsCount = missions.filter(m => !m.done).length;

  // MOBILE LAYOUT
  if (isMobile) {
    return (
      <div className="p-4 space-y-6 select-none bg-background text-on-surface font-body-md min-h-full pb-20">
        {/* Floating companion simulator */}
        <div className="fixed bottom-20 right-4 z-30 cursor-pointer animate-bounce">
          <div className="bg-[#C0C0C0] border border-white p-2 flex flex-col items-center shadow-lg">
            <div className="w-10 h-10 bg-black border border-inset flex items-center justify-center relative overflow-hidden mb-1">
              <span className="material-symbols-outlined text-secondary-fixed-dim text-2xl animate-pulse">smart_toy</span>
            </div>
            <span className="font-code-sm text-[8px] text-black uppercase">Helper.sys</span>
          </div>
        </div>

        {/* Window: Daily Missions */}
        <section className="bg-[#C0C0C0] border-t border-l border-white border-r border-b border-[#333] shadow-md flex flex-col p-1">
          <div className="win-titlebar px-2 py-1 flex justify-between items-center bg-gradient-to-r from-[#190064] to-[#2d009d] text-white">
            <span className="font-headline-os-mobile text-[12px] font-bold">C:\DAILY_MISSIONS.EXE</span>
            <div className="flex gap-1">
              <button className="bg-[#C0C0C0] text-black w-4 h-4 border border-white border-r border-b border-[#333] flex items-center justify-center text-[10px] font-bold">X</button>
            </div>
          </div>
          <div className="bg-surface p-3 flex flex-col gap-3">
            {missions.map(task => (
              <div 
                key={task.id}
                onClick={() => handleMissionToggle(task.id)}
                className="flex items-center gap-3 bg-surface-container-high p-3 border border-outline-variant hover:border-primary/50 transition-colors cursor-pointer group"
              >
                <span className="material-symbols-outlined text-primary group-hover:text-glow-primary">save</span>
                <div className="flex-1">
                  <p className={`font-body-md text-[13px] leading-tight text-on-surface ${task.done ? 'line-through opacity-50' : ''}`}>{task.title}</p>
                  <p className="font-code-sm text-[10px] text-secondary-fixed-dim uppercase">{task.type === 'XP' ? 'XP Objective' : 'Strength Training'}</p>
                </div>
                <div className="w-5 h-5 border border-inset bg-black flex items-center justify-center shrink-0">
                  {task.done && <span className="material-symbols-outlined text-primary text-[16px] font-bold">check</span>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Window: Character Stats */}
        <section className="bg-[#C0C0C0] border-t border-l border-white border-r border-b border-[#333] shadow-md flex flex-col p-1">
          <div className="win-titlebar px-2 py-1 flex justify-between items-center bg-gradient-to-r from-[#190064] to-[#2d009d] text-white">
            <span className="font-headline-os-mobile text-[12px] font-bold">C:\SYS_STATS.DLL</span>
            <div className="flex gap-1">
              <button className="bg-[#C0C0C0] text-black w-4 h-4 border border-white border-r border-b border-[#333] flex items-center justify-center text-[10px] font-bold">X</button>
            </div>
          </div>
          <div className="bg-black border border-inset p-4 flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50"></div>
            
            {/* Stat STR */}
            <div className="flex flex-col gap-1 relative z-10" onClick={() => handleTrainStat('STR')}>
              <div className="flex justify-between font-code-sm text-xs text-primary uppercase font-bold">
                <span>STR (Fitness)</span>
                <span>{str}/100</span>
              </div>
              <div className="h-3 bg-surface-container-highest border border-outline-variant w-full overflow-hidden">
                <div className="h-full bg-primary shadow-[0_0_8px_#ffade3] transition-all duration-500" style={{ width: `${str}%` }}></div>
              </div>
            </div>

            {/* Stat INT */}
            <div className="flex flex-col gap-1 relative z-10" onClick={() => handleTrainStat('INT')}>
              <div className="flex justify-between font-code-sm text-xs text-secondary-container uppercase font-bold">
                <span>INT (Learning)</span>
                <span>{intel}/100</span>
              </div>
              <div className="h-3 bg-surface-container-highest border border-outline-variant w-full overflow-hidden">
                <div className="h-full bg-secondary-container shadow-[0_0_8px_#00f4fe] transition-all duration-500" style={{ width: `${intel}%` }}></div>
              </div>
            </div>

            {/* Stat FOC */}
            <div className="flex flex-col gap-1 relative z-10" onClick={() => handleTrainStat('FOC')}>
              <div className="flex justify-between font-code-sm text-xs text-tertiary uppercase font-bold">
                <span>FOC (Deep Work)</span>
                <span>{foc}/100</span>
              </div>
              <div className="h-3 bg-surface-container-highest border border-outline-variant w-full overflow-hidden">
                <div className="h-full bg-tertiary shadow-[0_0_8px_#c8bfff] transition-all duration-500" style={{ width: `${foc}%` }}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Window: Active Campaigns */}
        <section className="bg-[#44353e]/40 backdrop-blur-md border border-[#00dce5] flex flex-col p-1">
          <div className="px-2 py-1 flex justify-between items-center bg-[#44353e]/80 border-b border-[#00dce5]/50">
            <span className="font-headline-os-mobile text-sm text-[#00dce5] font-bold">ACTIVE_CAMPAIGNS.DIR</span>
            <div className="flex gap-1">
              <button className="bg-[#C0C0C0] text-black w-4 h-4 border border-white border-r border-b border-[#333] flex items-center justify-center text-[10px] font-bold">X</button>
            </div>
          </div>
          <div className="p-4 grid grid-cols-2 gap-4">
            {projects.map(proj => (
              <div 
                key={proj.id} 
                className="bg-white p-2 flex flex-col border border-outline transform transition-transform cursor-pointer shadow-lg hover:z-10 relative"
                style={{ transform: `rotate(${proj.rotation}deg)` }}
              >
                <div className="aspect-square bg-gray-200 border border-inset overflow-hidden">
                  <img src={proj.image} alt={proj.title} className="w-full h-full object-cover filter contrast-125 saturate-150" />
                </div>
                <div className="pt-2 text-center pb-1">
                  <span className="font-code-sm text-xs text-black font-bold truncate block">{proj.title}</span>
                </div>
              </div>
            ))}
            <div 
              onClick={addCampaign}
              className="bg-surface-container-highest p-2 flex flex-col border border-dashed border-outline-variant hover:border-primary transition-colors cursor-pointer items-center justify-center min-h-[140px]"
            >
              <span className="material-symbols-outlined text-primary text-3xl mb-1 opacity-50">add_circle</span>
              <span className="font-code-sm text-[10px] text-primary opacity-50">New Campaign</span>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // DESKTOP LAYOUT
  return (
    <div className="p-4 space-y-6 select-none bg-background text-on-surface font-body-md min-h-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ================= LEFT COLUMN: Character Stats ================= */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-surface p-4 border border-outline-variant relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none"></div>
            
            <div className="text-center mb-6 relative z-10">
              <h3 className="font-headline-os text-[22px] text-primary neon-glow-primary font-bold">LVL {level}</h3>
              <p className="font-code-sm text-code-sm text-on-surface-variant uppercase">Architect Class</p>
            </div>

            {/* Main XP Bar */}
            <div className="mb-6 relative z-10">
              <div className="flex justify-between font-code-sm text-code-sm mb-1 text-secondary">
                <span>XP</span>
                <span>{xp.toLocaleString()} / 10,000</span>
              </div>
              <div className="h-4 bg-background border border-outline-variant w-full relative">
                <div 
                  className="absolute top-0 left-0 h-full bg-secondary-fixed neon-box-secondary pixel-progress transition-all duration-500"
                  style={{ width: `${(xp / 10000) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Stat Bars */}
            <div className="space-y-4 relative z-10">
              {/* Strength */}
              <div className="cursor-pointer group" onClick={() => handleTrainStat('STR')}>
                <div className="flex justify-between font-code-sm text-code-sm mb-1 text-primary group-hover:underline">
                  <span>STR (Strength)</span>
                  <span>{str} / 100</span>
                </div>
                <div className="h-2 bg-background border border-outline-variant w-full">
                  <div 
                    className="h-full bg-primary neon-box-primary pixel-progress transition-all duration-300"
                    style={{ width: `${str}%` }}
                  ></div>
                </div>
              </div>

              {/* Intelligence */}
              <div className="cursor-pointer group" onClick={() => handleTrainStat('INT')}>
                <div className="flex justify-between font-code-sm text-code-sm mb-1 text-tertiary-container group-hover:underline">
                  <span>INT (Intelligence)</span>
                  <span>{intel} / 100</span>
                </div>
                <div className="h-2 bg-background border border-outline-variant w-full">
                  <div 
                    className="h-full bg-tertiary-container shadow-[0_0_12px_rgba(152,137,255,0.5)] pixel-progress transition-all duration-300"
                    style={{ width: `${intel}%` }}
                  ></div>
                </div>
              </div>

              {/* Focus */}
              <div className="cursor-pointer group" onClick={() => handleTrainStat('FOC')}>
                <div className="flex justify-between font-code-sm text-code-sm mb-1 text-secondary-fixed group-hover:underline">
                  <span>FOC (Focus)</span>
                  <span>{foc} / 100</span>
                </div>
                <div className="h-2 bg-background border border-outline-variant w-full">
                  <div 
                    className="h-full bg-secondary-fixed neon-box-secondary pixel-progress transition-all duration-300"
                    style={{ width: `${foc}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <p className="text-[10px] font-code-sm text-center text-on-surface-variant mt-4 select-none animate-pulse">
              * Click stats above to train and upgrade them!
            </p>
          </div>

          {/* Quick Inventory */}
          <div className="glass-panel p-4 rounded-sm">
            <h4 className="font-code-sm text-code-sm uppercase text-secondary mb-3 flex items-center gap-2 border-b border-secondary/30 pb-1">
              <span className="material-symbols-outlined text-[16px]">backpack</span>
              Quick Inventory
            </h4>
            <div className="flex gap-2 flex-wrap">
              <span 
                className="bg-black border border-primary text-primary font-code-sm text-[10px] px-2 py-1 uppercase tracking-widest shadow-[0_0_5px_rgba(255,173,227,0.5)] cursor-pointer hover:bg-primary/10" 
                onClick={handleUseCoffee}
              >
                Coffee x{coffeeCount}
              </span>
              <span 
                className="bg-black border border-secondary text-secondary font-code-sm text-[10px] px-2 py-1 uppercase tracking-widest cursor-pointer hover:bg-secondary/10" 
                onClick={handleUseFocusPotion}
              >
                Focus Potion x{focusPotionCount}
              </span>
              <span className="bg-black border border-tertiary text-tertiary font-code-sm text-[10px] px-2 py-1 uppercase tracking-widest">
                To-Do List
              </span>
            </div>
          </div>
        </div>

        {/* ================= MID COLUMN: Daily Missions & Projects ================= */}
        <div className="lg:col-span-5 space-y-6">
          {/* Daily Missions */}
          <div className="glass-panel p-4 rounded-sm relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            <h2 className="font-display-lg text-2xl md:text-3xl text-white mb-4 tracking-tighter relative z-10 flex items-center gap-3">
              DAILY.SYS
              <span className="text-[10px] font-code-sm text-primary animate-pulse bg-primary/20 px-2 py-1 rounded">
                {activeMissionsCount} ACTIVE
              </span>
            </h2>
            
            <div className="grid grid-cols-1 gap-4 relative z-10">
              {missions.map(mission => (
                <div 
                  key={mission.id}
                  onClick={() => handleMissionToggle(mission.id)}
                  className={`bg-surface-container-high border border-outline-variant p-4 flex gap-4 items-start transition-all cursor-pointer group ${
                    mission.done 
                      ? 'border-green-500/50 opacity-60 bg-green-950/20' 
                      : 'border-outline-variant hover:border-primary'
                  }`}
                >
                  <div className={`w-10 h-10 bg-black border flex items-center justify-center shrink-0 transition-all ${
                    mission.done ? 'border-green-500 text-green-500' : 'border-primary text-primary group-hover:neon-box-primary'
                  }`}>
                    <span className={`material-symbols-outlined ${!mission.done && 'group-hover:neon-glow-primary'}`}>
                      {mission.done ? 'check' : (mission.id === 1 ? 'terminal' : 'fitness_center')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-headline-os text-[14px] font-bold mb-1 ${mission.done ? 'line-through text-win-dark-gray' : 'text-on-surface'}`}>
                      {mission.title}
                    </h4>
                    <p className="font-body-sm text-[12px] text-on-surface-variant leading-tight">{mission.desc}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className={`text-[10px] font-code-sm px-1.5 py-0.5 rounded ${
                        mission.done ? 'bg-green-500/20 text-green-400' : 'bg-secondary/15 text-secondary'
                      }`}>
                        {mission.type === 'XP' ? `+${mission.xp} XP` : `+${mission.value} STR`}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Campaigns */}
          <div>
            <h3 className="font-code-sm text-[12px] uppercase text-secondary-fixed mb-4 border-b border-secondary-fixed/30 pb-2 font-bold">
              Active Campaigns // Projects
            </h3>
            <div className="flex flex-wrap gap-6 relative pl-4">
              {projects.slice(0, 3).map(proj => (
                <div 
                  key={proj.id} 
                  className="bg-white p-2 pb-6 shadow-xl transform transition-transform hover:scale-105 hover:z-20 cursor-pointer border border-gray-200 w-40"
                  style={{ transform: `rotate(${proj.rotation}deg)` }}
                >
                  <div className="aspect-square bg-gray-200 mb-2 relative overflow-hidden border border-gray-300">
                    <img 
                      alt={proj.title} 
                      className="w-full h-full object-cover filter contrast-125 saturate-150" 
                      src={proj.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/20 mix-blend-overlay"></div>
                  </div>
                  <p className="font-headline-os text-[11px] text-black font-bold text-center truncate">{proj.title}</p>
                  <p className="font-code-sm text-[9px] text-gray-500 text-center mt-1">Status: {proj.progress}%</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= RIGHT COLUMN: Matrix & Analytics ================= */}
        <div className="lg:col-span-4 space-y-6">
          {/* Habit Matrix */}
          <div className="bg-surface p-4 border border-outline-variant">
            <h4 className="font-code-sm text-[11px] text-secondary-fixed mb-3 font-bold border-b border-secondary-fixed/20 pb-1">
              D:\HABITS\MATRIX.BAT
            </h4>
            <p className="font-code-sm text-[10px] text-on-surface-variant mb-4">&gt; Weekly matrix highlights...</p>
            
            <div className="grid grid-cols-7 gap-1.5">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, dIdx) => (
                <div key={dIdx} className="flex flex-col gap-1.5 items-center">
                  <span className="font-code-sm text-[9px] text-secondary-fixed">{day}</span>
                  {habits.slice(0, 3).map((h, hIdx) => {
                    const active = h.days[dIdx];
                    return (
                      <div 
                        key={hIdx} 
                        className={`w-5 h-5 border ${
                          active 
                            ? (hIdx === 0 ? 'bg-primary border-white neon-box-primary' : hIdx === 1 ? 'bg-secondary-fixed border-white neon-box-secondary' : 'bg-tertiary-container border-white')
                            : 'bg-surface-container-highest border-outline-variant'
                        }`}
                      ></div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-outline-variant flex flex-wrap gap-2 text-[9px] font-code-sm">
              <div className="flex items-center gap-1"><div className="w-2 h-2 bg-primary"></div> Reading</div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 bg-secondary-fixed"></div> Code</div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 bg-tertiary-container"></div> Gym</div>
            </div>
          </div>

          {/* Life Analytics */}
          <div className="glass-panel p-4 rounded-sm">
            <h3 className="font-code-sm text-[11px] uppercase text-white mb-4 font-bold border-b border-white/20 pb-1">
              Analytics.vxd
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[10px] font-code-sm text-on-surface-variant mb-2">
                  <span>Output Signal</span>
                  <span className="text-secondary-fixed">+12%</span>
                </div>
                <div className="flex items-end gap-1 h-16 border-b border-l border-outline-variant pb-1 pl-1">
                  <div className="w-full bg-surface-container-highest h-[30%] hover:bg-secondary-fixed/50 transition-colors"></div>
                  <div className="w-full bg-surface-container-highest h-[50%] hover:bg-secondary-fixed/50 transition-colors"></div>
                  <div className="w-full bg-secondary-fixed h-[80%] shadow-[0_0_8px_rgba(99,247,255,0.4)]"></div>
                  <div className="w-full bg-surface-container-highest h-[40%] hover:bg-secondary-fixed/50 transition-colors"></div>
                  <div className="w-full bg-surface-container-highest h-[60%] hover:bg-secondary-fixed/50 transition-colors"></div>
                  <div className="w-full bg-primary h-[90%] shadow-[0_0_8px_rgba(255,173,227,0.4)]"></div>
                  <div className="w-full bg-surface-container-highest h-[70%] hover:bg-secondary-fixed/50 transition-colors"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
