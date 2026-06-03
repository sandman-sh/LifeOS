import React, { useState } from 'react';
import type { Quest, Habit, Project, ChatMessage } from '../../types';
import { Dashboard } from './Dashboard';
import { QuestLog } from './QuestLog';
import { SkillTree } from './SkillTree';
import { HabitMatrix } from './HabitMatrix';
import { WellnessCenter } from './WellnessCenter';
import { AICompanionCenter } from './AICompanionCenter';
import { ProjectsDirectory } from './ProjectsDirectory';

interface MobileShellProps {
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
  calm: number;
  setCalm: React.Dispatch<React.SetStateAction<number>>;
  stress: number;
  setStress: React.Dispatch<React.SetStateAction<number>>;
  coffeeCount: number;
  setCoffeeCount: React.Dispatch<React.SetStateAction<number>>;
  focusPotionCount: number;
  setFocusPotionCount: React.Dispatch<React.SetStateAction<number>>;
  bossHp: number;
  setBossHp: React.Dispatch<React.SetStateAction<number>>;
  bossDefeated: boolean;
  setBossDefeated: React.Dispatch<React.SetStateAction<boolean>>;
  sleepMins: number;
  setSleepMins: React.Dispatch<React.SetStateAction<number>>;
  workoutMins: number;
  setWorkoutMins: React.Dispatch<React.SetStateAction<number>>;
  meditationMins: number;
  setMeditationMins: React.Dispatch<React.SetStateAction<number>>;
  waterLiters: number;
  setWaterLiters: React.Dispatch<React.SetStateAction<number>>;
  companionHappiness: number;
  setCompanionHappiness: React.Dispatch<React.SetStateAction<number>>;
  companionEnergy: number;
  setCompanionEnergy: React.Dispatch<React.SetStateAction<number>>;
  companionXp: number;
  setCompanionXp: React.Dispatch<React.SetStateAction<number>>;
  chatLog: ChatMessage[];
  setChatLog: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  unlockedSkillIds: string[];
  setUnlockedSkillIds: React.Dispatch<React.SetStateAction<string[]>>;
  quests: Quest[];
  setQuests: React.Dispatch<React.SetStateAction<Quest[]>>;
  habits: Habit[];
  setHabits: React.Dispatch<React.SetStateAction<Habit[]>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  missions: any[];
  setMissions: React.Dispatch<React.SetStateAction<any[]>>;
  addXp: (amount: number) => void;
  strikeBoss: (damage: number) => void;
}

export const MobileShell: React.FC<MobileShellProps> = (props) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'quests' | 'projects' | 'skills' | 'habits' | 'wellness' | 'assistant'>('dashboard');

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            isMobile
            xp={props.xp} setXp={props.setXp}
            level={props.level} setLevel={props.setLevel}
            sp={props.sp} setSp={props.setSp}
            str={props.str} setStr={props.setStr}
            intel={props.intel} setIntel={props.setIntel}
            foc={props.foc} setFoc={props.setFoc}
            coffeeCount={props.coffeeCount} setCoffeeCount={props.setCoffeeCount}
            focusPotionCount={props.focusPotionCount} setFocusPotionCount={props.setFocusPotionCount}
            projects={props.projects} setProjects={props.setProjects}
            missions={props.missions} setMissions={props.setMissions}
            habits={props.habits}
            addXp={props.addXp}
          />
        );
      case 'quests':
        return (
          <QuestLog 
            isMobile
            bossHp={props.bossHp} setBossHp={props.setBossHp}
            bossDefeated={props.bossDefeated} setBossDefeated={props.setBossDefeated}
            quests={props.quests} setQuests={props.setQuests}
            addXp={props.addXp}
            strikeBoss={props.strikeBoss}
          />
        );
      case 'skills':
        return (
          <SkillTree 
            isMobile
            sp={props.sp} setSp={props.setSp}
            unlockedSkillIds={props.unlockedSkillIds} setUnlockedSkillIds={props.setUnlockedSkillIds}
          />
        );
      case 'habits':
        return (
          <HabitMatrix 
            isMobile
            habits={props.habits} setHabits={props.setHabits}
            addXp={props.addXp}
          />
        );
      case 'wellness':
        return (
          <WellnessCenter 
            isMobile
            energy={props.companionEnergy} setEnergy={props.setCompanionEnergy}
            focus={props.foc} setFocus={props.setFoc}
            calm={props.calm} setCalm={props.setCalm}
            stress={props.stress} setStress={props.setStress}
            sleepMins={props.sleepMins} setSleepMins={props.setSleepMins}
            workoutMins={props.workoutMins} setWorkoutMins={props.setWorkoutMins}
            meditationMins={props.meditationMins} setMeditationMins={props.setMeditationMins}
            waterLiters={props.waterLiters} setWaterLiters={props.setWaterLiters}
            setCompanionHappiness={props.setCompanionHappiness}
            addXp={props.addXp}
          />
        );
      case 'assistant':
        return (
          <AICompanionCenter 
            isMobile
            happiness={props.companionHappiness} setHappiness={props.setCompanionHappiness}
            energy={props.companionEnergy} setEnergy={props.setCompanionEnergy}
            xp={props.companionXp} setXp={props.setCompanionXp}
            chatLog={props.chatLog} setChatLog={props.setChatLog}
            addXp={props.addXp}
          />
        );
      case 'projects':
        return (
          <ProjectsDirectory 
            isMobile
            projects={props.projects} setProjects={props.setProjects}
            addXp={props.addXp}
          />
        );
      default:
        return (
          <Dashboard 
            isMobile
            xp={props.xp} setXp={props.setXp}
            level={props.level} setLevel={props.setLevel}
            sp={props.sp} setSp={props.setSp}
            str={props.str} setStr={props.setStr}
            intel={props.intel} setIntel={props.setIntel}
            foc={props.foc} setFoc={props.setFoc}
            coffeeCount={props.coffeeCount} setCoffeeCount={props.setCoffeeCount}
            focusPotionCount={props.focusPotionCount} setFocusPotionCount={props.setFocusPotionCount}
            projects={props.projects} setProjects={props.setProjects}
            missions={props.missions} setMissions={props.setMissions}
            habits={props.habits}
            addXp={props.addXp}
          />
        );
    }
  };

  const tabs = [
    { id: 'dashboard', name: 'Dash', icon: 'dashboard' },
    { id: 'quests', name: 'Quests', icon: 'swords' },
    { id: 'projects', name: 'Projects', icon: 'account_tree' },
    { id: 'skills', name: 'Skills', icon: 'military_tech' },
    { id: 'habits', name: 'Habits', icon: 'rebase_edit' },
    { id: 'wellness', name: 'Wellness', icon: 'self_improvement' },
    { id: 'assistant', name: 'Companion', icon: 'smart_toy' }
  ] as const;

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-surface">
      {/* Mobile Top Header (Classic simulated OS wrapper style) */}
      <header className="h-12 bg-surface-container border-b-2 border-outline-variant flex justify-between items-center px-4 shadow-[0_0_12px_rgba(255,173,227,0.3)] sticky top-0 z-[50]">
        <span className="font-headline-os text-headline-os-mobile text-primary drop-shadow-[0_0_8px_rgba(255,173,227,0.6)] font-bold animate-pulse">
          Life.exe Mobile
        </span>
        <div className="flex gap-3 text-primary">
          <span className="material-symbols-outlined text-[18px]">bolt</span>
          <span className="material-symbols-outlined text-[18px]">notifications</span>
          <span className="material-symbols-outlined text-[18px]">signal_cellular_4_bar</span>
        </div>
      </header>

      {/* Screen Title */}
      <div className="win95-window m-2 shrink-0">
        <div className="win95-titlebar h-6 flex justify-between items-center px-2 bg-gradient-to-r from-primary-container to-[#190064] text-white">
          <span className="font-code-sm text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[12px]">{tabs.find(t => t.id === activeTab)?.icon}</span>
            {activeTab}_log.exe
          </span>
          <div className="flex gap-1">
            <span className="w-3.5 h-3.5 bg-win-gray border border-white/60 text-[8px] flex items-center justify-center text-win-black font-bold">X</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pb-16 px-1">
        {renderActiveScreen()}
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full h-14 bg-surface-container-highest border-t-2 border-outline shadow-[0_-4px_10px_rgba(0,0,0,0.5)] z-50 flex justify-around items-center px-1">
        {tabs.map(tab => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 py-1 h-12 transition-all rounded-sm ${
                isActive
                  ? 'bg-primary text-on-primary shadow-[inset_1px_1px_0_rgba(255,255,255,0.5),inset_-1px_-1px_0_rgba(0,0,0,0.3)] transform translate-y-px border border-white/20'
                  : 'text-on-surface hover:bg-surface-bright active:translate-y-px'
              }`}
            >
              <span className={`material-symbols-outlined text-[18px] ${isActive ? 'font-bold' : ''}`}>
                {tab.icon}
              </span>
              <span className={`font-code-sm text-[8px] uppercase mt-0.5 tracking-tighter truncate max-w-[50px] ${isActive ? 'font-bold' : ''}`}>
                {tab.name}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
