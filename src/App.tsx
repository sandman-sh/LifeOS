import { useState, useEffect } from 'react';
import type { OSWindow, Quest, Habit, Project, ChatMessage } from './types';
import { RetroWindow } from './components/RetroWindow';
import { Taskbar } from './components/Taskbar';
import { DesktopIcon } from './components/DesktopIcon';
import { MobileShell } from './components/screens/MobileShell';

// Import screens
import { Dashboard } from './components/screens/Dashboard';
import { QuestLog } from './components/screens/QuestLog';
import { SkillTree } from './components/screens/SkillTree';
import { HabitMatrix } from './components/screens/HabitMatrix';
import { WellnessCenter } from './components/screens/WellnessCenter';
import { AICompanionCenter } from './components/screens/AICompanionCenter';
import { ProjectsDirectory } from './components/screens/ProjectsDirectory';

function App() {
  const [isMobile, setIsMobile] = useState(false);
  const [maxZIndex, setMaxZIndex] = useState(10);
  const [activeWindowId, setActiveWindowId] = useState<string | null>('dashboard');

  // central RPG Stats & XP
  const [xp, setXp] = useState(8400);
  const [level, setLevel] = useState(42);
  const [sp, setSp] = useState(12); // Skill Points
  
  const [str, setStr] = useState(45);
  const [intel, setIntel] = useState(88);
  const [foc, setFoc] = useState(60);

  // Character Stats mapping to Wellness Center
  const [calm, setCalm] = useState(50);
  const [stress, setStress] = useState(24);

  // central Inventory
  const [coffeeCount, setCoffeeCount] = useState(3);
  const [focusPotionCount, setFocusPotionCount] = useState(1);

  // central Boss HP
  const [bossHp, setBossHp] = useState(4500); // Out of 10000
  const [bossDefeated, setBossDefeated] = useState(false);

  // central Wellness logs
  const [sleepMins, setSleepMins] = useState(435);
  const [workoutMins, setWorkoutMins] = useState(24);
  const [meditationMins, setMeditationMins] = useState(5);
  const [waterLiters, setWaterLiters] = useState(1.5);

  // central Companion stats & log
  const [companionHappiness, setCompanionHappiness] = useState(94);
  const [companionEnergy, setCompanionEnergy] = useState(88);
  const [companionXp, setCompanionXp] = useState(750);
  const [chatLog, setChatLog] = useState<ChatMessage[]>([
    { sender: 'SYSTEM', time: '10:42 AM', text: 'INITIATING PRODUCTIVITY PROTOCOL... KNOWLEDGE BASE LOADED.' },
    { sender: 'COACH', time: '10:42 AM', text: "You've been active for 2 hours. Your focus sync rate is optimal. Suggesting a 5-minute bio-break to maintain efficiency." },
    { sender: 'USER', time: '10:45 AM', text: 'Ignoring suggestion. Pushing through the next module.' },
    { sender: 'COACH', time: '10:45 AM', text: 'Warning: Sustained burn without cooling may lead to system fatigue. Entity Dragon_V2 happiness will decrease by 2% if break is skipped.' }
  ]);

  // Skill Tree nodes unlocked
  const [unlockedSkillIds, setUnlockedSkillIds] = useState<string[]>(['root', 'overclock', 'deep_state', 'hardware', 'kinetic', 'fuel']);

  // Shared Quests State
  const [quests, setQuests] = useState<Quest[]>([
    {
      id: 'q1',
      title: 'Finish API Integration',
      desc: 'Connect frontend services to the newly deployed backend endpoints. Ensure all error handling is strictly typed.',
      xp: 500,
      stars: 3,
      category: 'main',
      tag: 'Project X',
      icon: 'code',
      subTasks: [
        { id: 'st1', title: 'Auth Endpoints', done: true },
        { id: 'st2', title: 'User Data Fetch', done: false }
      ]
    },
    {
      id: 'q2',
      title: 'Redesign UI System',
      desc: 'Refactor all CSS classes into modern Win95/cyberpunk layouts.',
      xp: 800,
      stars: 4,
      category: 'main',
      tag: 'Core UI',
      icon: 'palette',
      subTasks: [
        { id: 'st3', title: 'Implement Bevel Borders', done: true },
        { id: 'st4', title: 'Setup Color Palette', done: true },
        { id: 'st5', title: 'Verify Mobile Shell', done: false }
      ]
    },
    {
      id: 'q3',
      title: 'Buy Groceries',
      desc: 'Get milk, coffee beans, and eggs from the market.',
      xp: 50,
      stars: 2,
      category: 'side',
      tag: 'Errand',
      icon: 'shopping_cart',
      subTasks: [
        { id: 'st6', title: 'Visit grocery shop', done: false }
      ]
    },
    {
      id: 'q4',
      title: '30 Min Workout',
      desc: 'A quick fitness routine to boost strength stats.',
      xp: 100,
      stars: 2,
      category: 'daily',
      tag: 'Health',
      icon: 'fitness_center',
      subTasks: [
        { id: 'st7', title: 'Warmup', done: true },
        { id: 'st8', title: 'Cardio / Weightlifting', done: false }
      ]
    }
  ]);

  // Shared Habits State
  const [habits, setHabits] = useState<Habit[]>([
    { id: 'h1', name: 'HYDRATION_PROTOCOL', icon: 'water_drop', color: 'text-secondary-fixed-dim', days: [true, true, true, true, false, false, false] },
    { id: 'h2', name: 'PHYSICAL_SYS_UPGRADE', icon: 'fitness_center', color: 'text-secondary-fixed-dim', days: [true, false, true, false, true, false, false] },
    { id: 'h3', name: 'CODE_PRACTICE', icon: 'code', color: 'text-secondary-fixed-dim', days: [true, true, true, true, true, false, false] },
    { id: 'h4', name: 'DATA_ASSIMILATION', icon: 'menu_book', color: 'text-secondary-fixed-dim', days: [false, true, false, false, true, false, false] }
  ]);

  // Shared Projects State
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 'p1',
      title: 'Build Cyberdeck V2',
      progress: 65,
      dueDate: '10/24/99',
      xpReward: 500,
      status: 'IN_PROGRESS',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCW34gj2ak5nb2_mmkGA_3doDeTFx2Srm2gw_6ByXC51tuOBeZh6NC2_pMO-rQHzjTUsCl-gsOr9wrHt1x2iRcKvnxyPPrN8e2PIE2_LKwkF1ihld59MEExGU78FX06zJ15CkZT_kE8i1S6BY2TKzsO2JlDSsypiTAMWavV1071cf_9q97acYhsM7VP26gH51mx6Rb4CzkeuqB5ouUA6QRSJrvK4dV6AToQyKWS1aUZVe7APCqbN-8kPren-nYnxrjZ4zdkqemjkAz3',
      rotation: -2
    },
    {
      id: 'p2',
      title: 'Neon EP Mix',
      progress: 100,
      dueDate: '05/12/99',
      xpReward: 1200,
      status: 'ARCHIVED',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcTr7CC4BdtLz-2ggCZ1HbL8H7FTsA3QTzfwSn6H9wSGmIgS5SWfEzk5ZaBkZ9vXoN_3tMXm8vw-R2D1P6Nj-PABCX2IbyPkleIhUjzER-YBuID1FFHJLr5f-l9FuyRfoxJJtuN1sq0Yryqmfwcen4AtBfG7Ovulo-JppZhIDlCYQz3eEPYBwT4dFPaVy-Us7fh2NYliahzcSBynOzTpb05yAsaePKiAtb7OiYdrigbJzORmNwnuOUCezMEcoUkVaSDjA0jJ0UHyuf',
      rotation: 3
    }
  ]);

  // Shared Missions State (Checklist on dashboard)
  const [missions, setMissions] = useState([
    { id: 1, title: 'Code Core Module', desc: 'Complete the API integration for V2.', xp: 500, done: false, type: 'XP' },
    { id: 2, title: 'Physical Training', desc: '45 min cardio session.', value: 200, done: false, type: 'STR' }
  ]);

  // Shared windows setup
  const [windows, setWindows] = useState<OSWindow[]>([
    {
      id: 'dashboard',
      title: 'Life.exe Dashboard',
      isOpen: true,
      isMinimized: false,
      zIndex: 10,
      position: { x: 140, y: 40 },
      size: { width: 950, height: 620 },
      deviceType: 'DESKTOP',
      icon: 'dashboard'
    },
    {
      id: 'quests',
      title: 'Quest Log',
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 180, y: 70 },
      size: { width: 900, height: 580 },
      deviceType: 'DESKTOP',
      icon: 'swords'
    },
    {
      id: 'projects',
      title: 'Projects Directory',
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 220, y: 100 },
      size: { width: 900, height: 580 },
      deviceType: 'DESKTOP',
      icon: 'account_tree'
    },
    {
      id: 'skills',
      title: 'Skill Tree Upgrade',
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 260, y: 130 },
      size: { width: 850, height: 550 },
      deviceType: 'DESKTOP',
      icon: 'military_tech'
    },
    {
      id: 'habits',
      title: 'Habit Matrix BAT',
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 300, y: 160 },
      size: { width: 850, height: 500 },
      deviceType: 'DESKTOP',
      icon: 'rebase_edit'
    },
    {
      id: 'wellness',
      title: 'Wellness Diagnostics',
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 340, y: 190 },
      size: { width: 900, height: 580 },
      deviceType: 'DESKTOP',
      icon: 'self_improvement'
    },
    {
      id: 'assistant',
      title: 'AI Companion Center',
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 380, y: 220 },
      size: { width: 900, height: 550 },
      deviceType: 'DESKTOP',
      icon: 'smart_toy'
    }
  ]);

  // Draggable Desktop Icons State
  const [iconPositions, setIconPositions] = useState<Record<string, { x: number; y: number }>>({
    dashboard: { x: 16, y: 24 },
    quests: { x: 16, y: 116 },
    projects: { x: 16, y: 208 },
    skills: { x: 16, y: 300 },
    habits: { x: 16, y: 392 },
    wellness: { x: 16, y: 484 },
    assistant: { x: 16, y: 576 }
  });

  const moveIcon = (id: string, x: number, y: number) => {
    // Restrict within window bounds (keep on screen)
    const clampedX = Math.max(0, Math.min(window.innerWidth - 80, x));
    const clampedY = Math.max(0, Math.min(window.innerHeight - 110, y));
    setIconPositions(prev => ({
      ...prev,
      [id]: { x: clampedX, y: clampedY }
    }));
  };

  // State triggers and utilities
  const addXp = (amount: number) => {
    setXp(prevXp => {
      const nextXp = prevXp + amount;
      if (nextXp >= 10000) {
        setLevel(prevLvl => prevLvl + 1);
        setSp(prevSp => prevSp + 2);
        // Level up log in companion coach
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setChatLog(prevChat => [
          ...prevChat,
          { sender: 'SYSTEM', time: timeStr, text: `LEVEL UP DETECTED: Player is now Level ${level + 1}!` },
          { sender: 'COACH', time: timeStr, text: `Congratulations, Architect. You have leveled up to Level ${level + 1}! 2 Skill Points (SP) have been added to your drive.` }
        ]);
        return nextXp - 10000;
      }
      return nextXp;
    });
  };

  const strikeBoss = (damage: number) => {
    if (bossHp > 0) {
      setBossHp(prevHp => {
        const nextHp = Math.max(prevHp - damage, 0);
        if (nextHp === 0) {
          setBossDefeated(true);
          // Defeat log in companion coach
          const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          setChatLog(prevChat => [
            ...prevChat,
            { sender: 'SYSTEM', time: timeStr, text: 'MEGA-BOSS [LAUNCH STARTUP] DEFEATED!' },
            { sender: 'COACH', time: timeStr, text: 'Amazing achievement! The Mega-Boss has been defeated, and your MVP is now fully live! System is running at maximum efficiency.' }
          ]);
        }
        return nextHp;
      });
    }
  };

  // Handle mobile detection and resizing
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const openWindow = (id: string) => {
    const nextZIndex = maxZIndex + 1;
    setMaxZIndex(nextZIndex);
    setActiveWindowId(id);

    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, isOpen: true, isMinimized: false, zIndex: nextZIndex };
      }
      return w;
    }));
  };

  const focusWindow = (id: string) => {
    const nextZIndex = maxZIndex + 1;
    setMaxZIndex(nextZIndex);
    setActiveWindowId(id);

    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, zIndex: nextZIndex };
      }
      return w;
    }));
  };

  const minimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, isMinimized: true };
      }
      return w;
    }));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, isOpen: false };
      }
      return w;
    }));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const moveWindow = (id: string, x: number, y: number) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, position: { x, y } };
      }
      return w;
    }));
  };

  const resizeWindow = (id: string, width: number, height: number) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, size: { width, height } };
      }
      return w;
    }));
  };

  const toggleWindowFromTaskbar = (id: string) => {
    const win = windows.find(w => w.id === id);
    if (!win) return;

    if (win.isMinimized || activeWindowId !== id) {
      openWindow(id);
    } else {
      minimizeWindow(id);
    }
  };

  // Render components passing down shared state props
  const renderWindowContent = (id: string) => {
    switch (id) {
      case 'dashboard':
        return (
          <Dashboard 
            xp={xp} setXp={setXp}
            level={level} setLevel={setLevel}
            sp={sp} setSp={setSp}
            str={str} setStr={setStr}
            intel={intel} setIntel={setIntel}
            foc={foc} setFoc={setFoc}
            coffeeCount={coffeeCount} setCoffeeCount={setCoffeeCount}
            focusPotionCount={focusPotionCount} setFocusPotionCount={setFocusPotionCount}
            projects={projects} setProjects={setProjects}
            missions={missions} setMissions={setMissions}
            habits={habits}
            addXp={addXp}
          />
        );
      case 'quests':
        return (
          <QuestLog 
            bossHp={bossHp} setBossHp={setBossHp}
            bossDefeated={bossDefeated} setBossDefeated={setBossDefeated}
            quests={quests} setQuests={setQuests}
            addXp={addXp}
            strikeBoss={strikeBoss}
          />
        );
      case 'projects':
        return (
          <ProjectsDirectory 
            projects={projects} setProjects={setProjects}
            addXp={addXp}
          />
        );
      case 'skills':
        return (
          <SkillTree 
            sp={sp} setSp={setSp}
            unlockedSkillIds={unlockedSkillIds} setUnlockedSkillIds={setUnlockedSkillIds}
          />
        );
      case 'habits':
        return (
          <HabitMatrix 
            habits={habits} setHabits={setHabits}
            addXp={addXp}
          />
        );
      case 'wellness':
        return (
          <WellnessCenter 
            energy={companionEnergy} setEnergy={setCompanionEnergy}
            focus={foc} setFocus={setFoc}
            calm={calm} setCalm={setCalm}
            stress={stress} setStress={setStress}
            sleepMins={sleepMins} setSleepMins={setSleepMins}
            workoutMins={workoutMins} setWorkoutMins={setWorkoutMins}
            meditationMins={meditationMins} setMeditationMins={setMeditationMins}
            waterLiters={waterLiters} setWaterLiters={setWaterLiters}
            setCompanionHappiness={setCompanionHappiness}
            addXp={addXp}
          />
        );
      case 'assistant':
        return (
          <AICompanionCenter 
            happiness={companionHappiness} setHappiness={setCompanionHappiness}
            energy={companionEnergy} setEnergy={setCompanionEnergy}
            xp={companionXp} setXp={setCompanionXp}
            chatLog={chatLog} setChatLog={setChatLog}
            addXp={addXp}
          />
        );
      default:
        return null;
    }
  };

  // Render Mobile layout if screen width is narrow
  if (isMobile) {
    return (
      <>
        <div className="crt-overlay"></div>
        <MobileShell 
          xp={xp} setXp={setXp}
          level={level} setLevel={setLevel}
          sp={sp} setSp={setSp}
          str={str} setStr={setStr}
          intel={intel} setIntel={setIntel}
          foc={foc} setFoc={setFoc}
          calm={calm} setCalm={setCalm}
          stress={stress} setStress={setStress}
          coffeeCount={coffeeCount} setCoffeeCount={setCoffeeCount}
          focusPotionCount={focusPotionCount} setFocusPotionCount={setFocusPotionCount}
          bossHp={bossHp} setBossHp={setBossHp}
          bossDefeated={bossDefeated} setBossDefeated={setBossDefeated}
          sleepMins={sleepMins} setSleepMins={setSleepMins}
          workoutMins={workoutMins} setWorkoutMins={setWorkoutMins}
          meditationMins={meditationMins} setMeditationMins={setMeditationMins}
          waterLiters={waterLiters} setWaterLiters={setWaterLiters}
          companionHappiness={companionHappiness} setCompanionHappiness={setCompanionHappiness}
          companionEnergy={companionEnergy} setCompanionEnergy={setCompanionEnergy}
          companionXp={companionXp} setCompanionXp={setCompanionXp}
          chatLog={chatLog} setChatLog={setChatLog}
          unlockedSkillIds={unlockedSkillIds} setUnlockedSkillIds={setUnlockedSkillIds}
          quests={quests} setQuests={setQuests}
          habits={habits} setHabits={setHabits}
          projects={projects} setProjects={setProjects}
          missions={missions} setMissions={setMissions}
          addXp={addXp}
          strikeBoss={strikeBoss}
        />
      </>
    );
  }

  // Render Desktop operating system simulator
  return (
    <div className="w-screen h-screen relative overflow-hidden bg-background">
      {/* Global CRT Screen Filter */}
      <div className="crt-overlay"></div>

      {/* Cyberpunk scrolling vaporwave grid */}
      <div className="vapor-grid"></div>

      {/* Retro synthwave sunset sun and ambient floating particles background */}
      <div className="synthwave-sun"></div>
      <div className="ambient-particles">
        <div className="particle animate-p1" style={{ left: '12%', animationDelay: '0s', animationDuration: '14s', backgroundColor: '#ffade3', boxShadow: '0 0 8px #ffade3' }}></div>
        <div className="particle animate-p2" style={{ left: '28%', animationDelay: '3s', animationDuration: '18s', backgroundColor: '#00dce5', boxShadow: '0 0 8px #00dce5' }}></div>
        <div className="particle animate-p3" style={{ left: '45%', animationDelay: '7s', animationDuration: '12s', backgroundColor: '#ffade3', boxShadow: '0 0 8px #ffade3' }}></div>
        <div className="particle animate-p4" style={{ left: '60%', animationDelay: '1s', animationDuration: '20s', backgroundColor: '#00dce5', boxShadow: '0 0 8px #00dce5' }}></div>
        <div className="particle animate-p5" style={{ left: '75%', animationDelay: '5s', animationDuration: '15s', backgroundColor: '#ffade3', boxShadow: '0 0 8px #ffade3' }}></div>
        <div className="particle animate-p6" style={{ left: '88%', animationDelay: '2s', animationDuration: '16s', backgroundColor: '#00dce5', boxShadow: '0 0 8px #00dce5' }}></div>
        <div className="particle animate-p7" style={{ left: '96%', animationDelay: '9s', animationDuration: '22s', backgroundColor: '#ffade3', boxShadow: '0 0 8px #ffade3' }}></div>
      </div>

      {/* Desktop Icons - absolute positioned and draggable */}
      {windows.map(win => {
        const pos = iconPositions[win.id] || { x: 16, y: 24 };
        return (
          <DesktopIcon 
            key={win.id}
            id={win.id}
            title={win.title.split(' ')[0]} // short name for desktop label
            icon={win.icon}
            x={pos.x}
            y={pos.y}
            onOpen={() => openWindow(win.id)}
            onMove={moveIcon}
          />
        );
      })}

      {/* Windows Layer */}
      <div className="w-full h-[calc(100vh-32px)] relative">
        {windows.map(win => (
          <RetroWindow
            key={win.id}
            id={win.id}
            title={win.title}
            isOpen={win.isOpen}
            isMinimized={win.isMinimized}
            zIndex={win.zIndex}
            position={win.position}
            size={win.size}
            isActive={win.id === activeWindowId}
            onFocus={() => focusWindow(win.id)}
            onMinimize={() => minimizeWindow(win.id)}
            onClose={() => closeWindow(win.id)}
            onMove={(x, y) => moveWindow(win.id, x, y)}
            onResize={(w, h) => resizeWindow(win.id, w, h)}
          >
            {renderWindowContent(win.id)}
          </RetroWindow>
        ))}
      </div>

      {/* Taskbar */}
      <Taskbar
        windows={windows}
        activeWindowId={activeWindowId}
        onStartAction={openWindow}
        onToggleWindow={toggleWindowFromTaskbar}
      />
    </div>
  );
}

export default App;
