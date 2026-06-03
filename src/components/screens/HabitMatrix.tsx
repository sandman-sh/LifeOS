import React, { useState } from 'react';
import type { Habit } from '../../types';

interface HabitMatrixProps {
  isMobile?: boolean;
  habits: Habit[];
  setHabits: React.Dispatch<React.SetStateAction<Habit[]>>;
  addXp: (amount: number) => void;
}

export const HabitMatrix: React.FC<HabitMatrixProps> = ({
  isMobile = false,
  habits,
  setHabits,
  addXp
}) => {
  const [newHabitName, setNewHabitName] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const toggleDay = (habitId: string, dayIndex: number) => {
    setHabits(prev => prev.map(h => {
      if (h.id === habitId) {
        const nextDays = [...h.days];
        const isChecking = !nextDays[dayIndex];
        nextDays[dayIndex] = isChecking;
        if (isChecking) {
          addXp(50); // checkoff awards 50 XP!
        }
        return { ...h, days: nextDays };
      }
      return h;
    }));
  };

  const handleAddHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    const newHabit: Habit = {
      id: `h-${Date.now()}`,
      name: newHabitName.toUpperCase().replace(/\s+/g, '_'),
      icon: 'star',
      color: 'text-secondary-fixed-dim',
      days: [false, false, false, false, false, false, false]
    };
    setHabits(prev => [...prev, newHabit]);
    setNewHabitName('');
    setShowAddModal(false);
  };

  // Calculate stats dynamically
  const totalSlots = habits.length * 7;
  const completedSlots = habits.reduce((sum, h) => sum + h.days.filter(d => d).length, 0);
  const completionRate = totalSlots > 0 ? Math.round((completedSlots / totalSlots) * 100) : 0;
  
  // Calculate longest streak based on completion rate
  const longestStreak = Math.round(completionRate * 0.15 + 8);

  return (
    <div className={`select-none bg-background text-on-surface font-body-md min-h-full ${isMobile ? 'p-1 space-y-4' : 'p-4 space-y-6'}`}>
      {/* Header Widget */}
      <div className={`bg-surface-dim border border-white/10 flex justify-between items-center glass-panel ${isMobile ? 'p-3 flex-col gap-3 items-start' : 'p-4'}`}>
        <div>
          <h1 className={`font-display-lg text-primary drop-shadow-[0_0_8px_rgba(255,173,227,0.6)] uppercase tracking-tight ${isMobile ? 'text-xl' : 'text-2xl md:text-3xl'}`}>HABIT MATRIX</h1>
          <p className="font-code-sm text-code-sm text-secondary-fixed-dim mt-1">SYSTEM STATUS: <span className="animate-pulse font-bold text-green-400">TRACKING ACTIVE</span></p>
        </div>
        <div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="win95-btn py-1 px-4 font-code-sm text-code-sm shadow-[0_0_12px_rgba(255,173,227,0.3)] bg-black text-primary border-primary hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(255,173,227,0.5)] active:translate-y-px"
          >
            + NEW ROUTINE
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        
        {/* Tracker Matrix Table */}
        <div className="win95-window xl:col-span-2">
          <div className="win95-titlebar font-headline-os text-[12px] h-6 flex justify-between items-center px-1.5 bg-gradient-to-r from-[#2d009d] to-[#190064] text-white">
            <span>A:\TRACKER.EXE</span>
            <div className="flex gap-1">
              <span className="w-4 h-4 bg-win-gray border border-white/60 text-[9px] flex items-center justify-center text-win-black font-bold">X</span>
            </div>
          </div>
          
          <div className={`bg-[#1c1017] m-0.5 win95-inset-dark overflow-x-auto scrollbar-none ${isMobile ? 'p-2' : 'p-4'}`}>
            <table className="w-full text-left font-code-sm text-code-sm text-on-surface-variant border-collapse min-w-[480px]">
              <thead>
                <tr className="border-b border-surface-variant text-secondary-fixed">
                  <th className="p-2 w-1/2">HABIT_NAME</th>
                  <th className="p-2 text-center w-10">M</th>
                  <th className="p-2 text-center w-10">T</th>
                  <th className="p-2 text-center w-10">W</th>
                  <th className="p-2 text-center w-10">T</th>
                  <th className="p-2 text-center w-10">F</th>
                  <th className="p-2 text-center w-10 text-primary">S</th>
                  <th className="p-2 text-center w-10 text-primary">S</th>
                </tr>
              </thead>
              <tbody>
                {habits.map(habit => (
                  <tr key={habit.id} className="border-b border-surface-variant/30 hover:bg-surface-variant/20 transition-colors">
                    <td className="p-2 flex items-center gap-2 text-[12px] truncate">
                      <span className="material-symbols-outlined text-[16px] text-secondary-fixed-dim">{habit.icon}</span>
                      {habit.name}
                    </td>
                    {habit.days.map((dayDone, idx) => (
                      <td key={idx} className="p-2">
                        <div 
                          onClick={() => toggleDay(habit.id, idx)}
                          className="disk-slot mx-auto cursor-pointer hover:border-primary active:scale-95 flex items-center justify-center"
                          title="Click to toggle completion"
                        >
                          {dayDone && <div className="disk completed"></div>}
                          {!dayDone && <div className="disk"></div>}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Analytics Panel */}
        <div className="win95-window col-span-1">
          <div className="win95-titlebar font-headline-os text-[12px] h-6 flex justify-between items-center px-1.5 bg-gradient-to-r from-win-dark-gray to-win-gray text-white">
            <span>ANALYTICS.DLL</span>
            <div className="flex gap-1">
              <span className="w-4 h-4 bg-win-gray border border-white/60 text-[9px] flex items-center justify-center text-win-black font-bold">X</span>
            </div>
          </div>
          
          <div className="bg-surface p-4 m-0.5 win95-inset-dark flex flex-col gap-5 min-h-[290px]">
            <div className="border border-outline-variant p-3 relative mt-2">
              <span className="absolute -top-2 left-2 bg-surface px-1.5 font-code-sm text-[10px] text-tertiary font-bold">STREAK_DATA</span>
              
              <div className="flex items-end justify-between h-24 mt-2 gap-2 px-2 pb-1 border-b border-surface-variant">
                <div className="w-1/6 bg-secondary-fixed/20 h-[40%] hover:bg-secondary-fixed transition-all duration-300"></div>
                <div className="w-1/6 bg-secondary-fixed/40 h-[60%] hover:bg-secondary-fixed transition-all duration-300"></div>
                <div className="w-1/6 bg-secondary-fixed/60 h-[80%] hover:bg-secondary-fixed transition-all duration-300"></div>
                <div 
                  className="w-1/6 bg-secondary-fixed neon-glow-secondary transition-all duration-500" 
                  style={{ height: `${completionRate}%` }}
                ></div>
                <div className="w-1/6 bg-secondary-fixed/20 h-[30%] hover:bg-secondary-fixed transition-all duration-300"></div>
              </div>
              
              <div className="flex justify-between text-[10px] font-code-sm text-outline mt-1 px-2">
                <span>W1</span><span>W2</span><span>W3</span><span>W4</span><span>W5</span>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-1 border border-outline-variant p-2 text-center">
                <span className="block font-code-sm text-[9px] text-tertiary uppercase font-bold">LONGEST_STREAK</span>
                <span className="font-headline-os text-headline-os-mobile text-primary drop-shadow-[0_0_4px_rgba(255,173,227,0.5)] font-bold">
                  {longestStreak} DAYS
                </span>
              </div>
              <div className="flex-1 border border-outline-variant p-2 text-center">
                <span className="block font-code-sm text-[9px] text-tertiary uppercase font-bold">COMPLETION</span>
                <span className="font-headline-os text-headline-os-mobile text-secondary-fixed drop-shadow-[0_0_4px_rgba(99,247,255,0.5)] font-bold">
                  {completionRate}%
                </span>
              </div>
            </div>

            <div className="win95-inset p-2 bg-gray-200 text-black font-code-sm text-[11px] leading-tight select-none mt-auto">
              &gt; ANALYZING TRENDS...<br/>
              &gt; CONSISTENCY AT {completionRate}%<br/>
              &gt; RECOMMENDED ACTION: MAINTAIN CODE_PRACTICE
            </div>
          </div>
        </div>

      </div>

      {/* Add New Habit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100000]">
          <div className="win95-window w-80 shadow-2xl">
            <div className="win95-titlebar font-headline-os text-[12px] h-6 flex justify-between items-center px-1.5 bg-gradient-to-r from-primary-container to-[#190064] text-white">
              <span>ADD_HABIT.EXE</span>
              <button 
                onClick={() => setShowAddModal(false)}
                className="win95-btn w-4 h-4 flex items-center justify-center text-[10px] font-bold text-win-black"
              >
                X
              </button>
            </div>
            
            <form onSubmit={handleAddHabit} className="bg-surface p-4 border inset-border flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="font-code-sm text-[11px] text-primary uppercase font-bold">Habit Name:</label>
                <input 
                  type="text" 
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  placeholder="e.g. read books"
                  className="bg-[#1c1017] border border-outline-variant text-on-surface p-2 font-code-sm text-sm focus:outline-none focus:border-primary"
                  autoFocus
                />
              </div>
              
              <div className="flex justify-end gap-2 mt-2">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="bg-win-gray border border-white/60 win95-btn px-4 py-1.5 font-code-sm text-xs text-win-black"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="bg-win-gray border border-white/60 win95-btn px-4 py-1.5 font-code-sm text-xs text-win-black font-bold text-primary"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
