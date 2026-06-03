import React, { useEffect } from 'react';

interface WellnessCenterProps {
  isMobile?: boolean;
  energy: number; // Companion energy
  setEnergy: React.Dispatch<React.SetStateAction<number>>;
  focus: number; // Player Focus
  setFocus: React.Dispatch<React.SetStateAction<number>>;
  calm: number;
  setCalm: React.Dispatch<React.SetStateAction<number>>;
  stress: number;
  setStress: React.Dispatch<React.SetStateAction<number>>;
  sleepMins: number;
  setSleepMins: React.Dispatch<React.SetStateAction<number>>;
  workoutMins: number;
  setWorkoutMins: React.Dispatch<React.SetStateAction<number>>;
  meditationMins: number;
  setMeditationMins: React.Dispatch<React.SetStateAction<number>>;
  waterLiters: number;
  setWaterLiters: React.Dispatch<React.SetStateAction<number>>;
  setCompanionHappiness: React.Dispatch<React.SetStateAction<number>>;
  addXp: (amount: number) => void;
}

export const WellnessCenter: React.FC<WellnessCenterProps> = ({
  isMobile = false,
  energy,
  setEnergy,
  focus,
  setFocus,
  calm,
  setCalm,
  stress,
  setStress,
  sleepMins,
  setSleepMins,
  workoutMins,
  setWorkoutMins,
  meditationMins,
  setMeditationMins,
  waterLiters,
  setWaterLiters,
  setCompanionHappiness,
  addXp
}) => {

  // Equalizer visualizer effect
  useEffect(() => {
    const timer = setInterval(() => {
      // Small random stress fluctuation to simulate life activity
      setStress(s => Math.max(10, Math.min(60, s + (Math.random() > 0.5 ? 1 : -1))));
    }, 2000);
    return () => clearInterval(timer);
  }, [setStress]);

  const handleLogSleep = () => {
    setSleepMins(m => m + 30);
    setEnergy(e => Math.min(e + 5, 100)); // Sleep restores dragon energy
    addXp(50);
  };

  const handleLogWorkout = () => {
    setWorkoutMins(m => m + 10);
    setEnergy(e => Math.max(e - 10, 0)); // Exercise drains energy but builds core stats
    setStress(s => Math.max(10, s - 5)); // Workout releases stress
    addXp(100);
  };

  const handleLogMeditation = () => {
    setMeditationMins(m => m + 5);
    setCalm(c => Math.min(c + 15, 100));
    setStress(s => Math.max(10, s - 10)); // Meditation calms stress CPU
    setCompanionHappiness(h => Math.min(h + 5, 100)); // Dragon loves peace
    addXp(60);
  };

  const handleLogWater = () => {
    setWaterLiters(l => Math.min(l + 0.25, 3.0));
    setCalm(c => Math.min(c + 2, 100));
    addXp(15);
  };

  return (
    <div className={`select-none bg-background text-on-surface font-body-sm min-h-full ${isMobile ? 'p-1 space-y-4' : 'p-4 space-y-6'}`}>
      {/* Title section */}
      <div className={`border border-outline-variant bg-surface-container-low min-h-[120px] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4 ${isMobile ? 'p-3' : 'p-4'}`}>
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-screen pointer-events-none" 
          style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBSRA7TZAaHYL3HZ0s8NiLAUTytmHXiBS4eZ_44F0SUONVXKhAPaaFJIrkFtCVWFycFFSfraYEL9tsTkNtXuxuV8ln1PUn9BN0UVR_QksmoyV5yiEvJ5qRL5ku150do4YZCYBlMau7AlxLEcVq57mf78zE7kIqVbn6CDxNDe4JA_eCrMbZnG5TIlUwI5EA2epDdcBojKZcqzgFVFtHMT2YqSzKTiGLjealLiQmOyFGD3LpjzxzQGocHQSoGn78e_c-b9kc-6Swiys_F')` }}
        ></div>
        
        <div className="relative z-10 flex flex-col gap-2 w-full md:w-2/3">
          <h2 className={`font-display-lg text-on-surface drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] font-bold ${isMobile ? 'text-xl' : 'text-2xl md:text-3xl'}`}>
            SYSTEM <span className="text-secondary-fixed drop-shadow-[0_0_12px_#63f7ff]">DIAGNOSTIC</span>
          </h2>
          <p className="font-body-md text-[13px] text-on-surface-variant leading-relaxed">
            Monitoring bio-metrics and vital subroutines. Ensure all drives are functioning optimally to prevent system crash.
          </p>
        </div>

        {/* Mini Status Terminal */}
        <div className={`relative z-10 bg-surface border border-primary p-3 flex-col gap-1 w-full sm:w-64 font-code-sm text-code-sm text-primary shadow-[inset_0_0_10px_rgba(255,173,227,0.2)] ${isMobile ? 'hidden' : 'flex'}`}>
          <div className="flex justify-between border-b border-outline-variant pb-1 mb-1 font-bold">
            <span>UPTIME</span>
            <span className="text-on-surface">42h 16m</span>
          </div>
          <div className="flex justify-between">
            <span>CPU_LOAD (STRESS)</span>
            <span className="text-secondary-fixed animate-pulse">{stress}%</span>
          </div>
          <div className="flex justify-between">
            <span>RAM_CACHE (ENERGY)</span>
            <span className="text-secondary-fixed">{energy}%</span>
          </div>
        </div>
      </div>

      {/* Complex Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        
        {/* Left Column: Synthesizer Mood Tracker */}
        <div className="lg:col-span-5 bg-surface-container win95-outer p-[2px] shadow-[4px_4px_0_var(--tw-colors-surface-container-highest)]">
          <div className="bg-surface-variant px-2.5 py-1 border-b border-surface-container-lowest flex items-center justify-between">
            <span className="font-code-sm text-[11px] text-on-surface-variant uppercase font-bold">SYNTH_MOOD_EQ</span>
          </div>
          
          <div className="p-1 bg-surface">
            <div className="bg-surface-container-lowest border-2 border-outline-variant p-4 flex flex-col gap-6">
              {/* Equalizer Visualizer */}
              <div className="flex justify-between items-end h-32 border-b-2 border-outline-variant pb-2 px-2 gap-3">
                {/* NRG (Energy) */}
                <div className="flex flex-col gap-1 w-full items-center">
                  <div className={`w-full h-2 ${energy >= 90 ? 'bg-secondary-fixed' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${energy >= 70 ? 'bg-secondary-fixed' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${energy >= 50 ? 'bg-secondary-fixed box-glow-secondary' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${energy >= 30 ? 'bg-secondary-fixed' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${energy >= 15 ? 'bg-secondary-fixed' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${energy >= 5 ? 'bg-secondary-fixed' : 'bg-surface-bright opacity-30'}`}></div>
                  <span className="font-code-sm text-[10px] text-on-surface mt-2 font-bold">NRG</span>
                </div>
                {/* FCS (Focus) */}
                <div className="flex flex-col gap-1 w-full items-center">
                  <div className={`w-full h-2 ${focus >= 90 ? 'bg-primary' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${focus >= 70 ? 'bg-primary' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${focus >= 50 ? 'bg-primary box-glow-primary shadow-[0_0_8px_#ffade3]' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${focus >= 30 ? 'bg-primary' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${focus >= 15 ? 'bg-primary' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${focus >= 5 ? 'bg-primary' : 'bg-surface-bright opacity-30'}`}></div>
                  <span className="font-code-sm text-[10px] text-on-surface mt-2 font-bold">FCS</span>
                </div>
                {/* CLM (Calm) */}
                <div className="flex flex-col gap-1 w-full items-center">
                  <div className={`w-full h-2 ${calm >= 90 ? 'bg-tertiary' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${calm >= 70 ? 'bg-tertiary' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${calm >= 50 ? 'bg-tertiary shadow-[0_0_8px_#c8bfff]' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${calm >= 30 ? 'bg-tertiary' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${calm >= 15 ? 'bg-tertiary' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${calm >= 5 ? 'bg-tertiary' : 'bg-surface-bright opacity-30'}`}></div>
                  <span className="font-code-sm text-[10px] text-on-surface mt-2 font-bold">CLM</span>
                </div>
                {/* STR (Stress) */}
                <div className="flex flex-col gap-1 w-full items-center">
                  <div className={`w-full h-2 ${stress >= 90 ? 'bg-error' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${stress >= 70 ? 'bg-error' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${stress >= 50 ? 'bg-error shadow-[0_0_8px_#ffb4ab]' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${stress >= 30 ? 'bg-error' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${stress >= 15 ? 'bg-error' : 'bg-surface-bright opacity-30'}`}></div>
                  <div className={`w-full h-2 ${stress >= 5 ? 'bg-error' : 'bg-surface-bright opacity-30'}`}></div>
                  <span className="font-code-sm text-[10px] text-error mt-2 font-bold">STR</span>
                </div>
              </div>

              {/* Retro Sliders (Interactive Sliders) */}
              <div className="flex justify-between px-2 gap-4">
                <div className="flex-grow flex flex-col items-center gap-1.5">
                  <span className="text-[9px] font-code-sm text-win-dark-gray">{energy}%</span>
                  <input 
                    type="range" min="0" max="100" value={energy} 
                    onChange={e => setEnergy(parseInt(e.target.value))}
                    className="w-full accent-secondary-fixed bg-surface-dim h-1.5 cursor-pointer"
                  />
                </div>
                <div className="flex-grow flex flex-col items-center gap-1.5">
                  <span className="text-[9px] font-code-sm text-win-dark-gray">{focus}%</span>
                  <input 
                    type="range" min="0" max="100" value={focus} 
                    onChange={e => setFocus(parseInt(e.target.value))}
                    className="w-full accent-primary bg-surface-dim h-1.5 cursor-pointer"
                  />
                </div>
                <div className="flex-grow flex flex-col items-center gap-1.5">
                  <span className="text-[9px] font-code-sm text-win-dark-gray">{calm}%</span>
                  <input 
                    type="range" min="0" max="100" value={calm} 
                    onChange={e => setCalm(parseInt(e.target.value))}
                    className="w-full accent-tertiary bg-surface-dim h-1.5 cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-outline-variant pt-4 mt-2">
                <span className="font-code-sm text-[10px] text-on-surface-variant font-bold">TUNER_DIAL</span>
                <div className="w-10 h-10 rounded-full border-4 border-surface-variant bg-surface-container relative flex items-center justify-center shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
                  <div className="w-1 h-3 bg-primary absolute top-1 origin-bottom" style={{ transform: `rotate(${calm * 2.7 - 135}deg)` }}></div>
                  <div className="w-2 h-2 rounded-full bg-surface-bright"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Cassette Rack */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-gutter">
          
          {/* Cassette 1: Sleep */}
          <div className="win95-window bg-surface-variant p-[2px] flex flex-col relative group transform transition-transform hover:-translate-y-1 hover:shadow-[0_8px_16px_rgba(0,0,0,0.8)]">
            <div className="bg-surface p-2 border border-outline flex flex-col gap-3 h-full">
              <div className="bg-inverse-surface text-inverse-on-surface py-1 px-2 font-code-sm text-[10px] uppercase tracking-wide border-b-2 border-r-2 border-black/20 flex justify-between items-center font-bold">
                <span>SIDE A</span>
                <span>SLEEP_LOG.DAT</span>
                <span className="material-symbols-outlined text-[13px]">bedtime</span>
              </div>
              
              <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-[12px] p-2 flex justify-between items-center relative overflow-hidden h-20">
                <div className="w-10 h-10 rounded-full border-4 border-surface-variant bg-surface flex items-center justify-center z-10">
                  <div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-outline-variant"></div>
                  </div>
                </div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-8 bg-surface border-y border-outline-variant flex items-center px-10">
                  <div className="h-6 w-full bg-surface-variant relative overflow-hidden">
                    <div className="absolute left-0 top-0 h-full bg-tertiary opacity-85 transition-all duration-500" style={{ width: `${Math.min((sleepMins / 600) * 100, 100)}%` }}></div>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full border-4 border-surface-variant bg-surface flex items-center justify-center z-10">
                  <div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-outline-variant"></div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-1">
                <button 
                  onClick={handleLogSleep}
                  className="win95-btn py-0.5 px-2 font-code-sm text-[10px] text-win-black"
                >
                  +30 MINS
                </button>
                <div className={`text-center font-code-sm text-tertiary font-bold ${isMobile ? 'text-[9px] truncate max-w-[150px]' : 'text-[11px]'}`}>
                  {Math.round((sleepMins / 480) * 100)}% - {Math.floor(sleepMins / 60)}h {sleepMins % 60}m RECOVERED
                </div>
              </div>
            </div>
          </div>

          {/* Cassette 2: Exercise */}
          <div className="win95-window bg-surface-variant p-[2px] flex flex-col relative group transform transition-transform hover:-translate-y-1 hover:shadow-[0_8px_16px_rgba(0,0,0,0.8)]">
            <div className="bg-surface p-2 border border-outline flex flex-col gap-3 h-full">
              <div className="bg-inverse-surface text-inverse-on-surface py-1 px-2 font-code-sm text-[10px] uppercase tracking-wide border-b-2 border-r-2 border-black/20 flex justify-between items-center font-bold">
                <span>SIDE A</span>
                <span>KINETIC.EXE</span>
                <span className="material-symbols-outlined text-[13px]">fitness_center</span>
              </div>
              
              <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-[12px] p-2 flex justify-between items-center relative overflow-hidden h-20">
                <div className="w-10 h-10 rounded-full border-4 border-surface-variant bg-surface flex items-center justify-center z-10">
                  <div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-outline-variant"></div>
                  </div>
                </div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-8 bg-surface border-y border-outline-variant flex items-center px-10">
                  <div className="h-6 w-full bg-surface-variant relative overflow-hidden">
                    <div className="absolute left-0 top-0 h-full bg-primary opacity-85 transition-all duration-500" style={{ width: `${Math.min((workoutMins / 60) * 100, 100)}%` }}></div>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full border-4 border-surface-variant bg-surface flex items-center justify-center z-10">
                  <div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-outline-variant"></div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-1">
                <button 
                  onClick={handleLogWorkout}
                  className="win95-btn py-0.5 px-2 font-code-sm text-[10px] text-win-black"
                >
                  +10 MINS
                </button>
                <div className={`text-center font-code-sm text-primary font-bold shadow-[0_0_8px_#ffade3] ${isMobile ? 'text-[9px] truncate max-w-[150px]' : 'text-[11px]'}`}>
                  {Math.round((workoutMins / 60) * 100)}% - {workoutMins}/60 MINS
                </div>
              </div>
            </div>
          </div>

          {/* Cassette 3: Meditation */}
          <div className="win95-window bg-surface-variant p-[2px] flex flex-col relative group transform transition-transform hover:-translate-y-1 hover:shadow-[0_8px_16px_rgba(0,0,0,0.8)]">
            <div className="bg-surface p-2 border border-outline flex flex-col gap-3 h-full">
              <div className="bg-inverse-surface text-inverse-on-surface py-1 px-2 font-code-sm text-[10px] uppercase tracking-wide border-b-2 border-r-2 border-black/20 flex justify-between items-center font-bold">
                <span>SIDE B</span>
                <span>DEFRAG_MIND.BIN</span>
                <span className="material-symbols-outlined text-[13px]">self_improvement</span>
              </div>
              
              <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-[12px] p-2 flex justify-between items-center relative overflow-hidden h-20">
                <div className="w-10 h-10 rounded-full border-4 border-surface-variant bg-surface flex items-center justify-center z-10">
                  <div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-outline-variant"></div>
                  </div>
                </div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-8 bg-surface border-y border-outline-variant flex items-center px-10">
                  <div className="h-6 w-full bg-surface-variant relative overflow-hidden">
                    <div className="absolute left-0 top-0 h-full bg-secondary-fixed opacity-85 transition-all duration-500" style={{ width: `${Math.min((meditationMins / 30) * 100, 100)}%` }}></div>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full border-4 border-surface-variant bg-surface flex items-center justify-center z-10">
                  <div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-outline-variant"></div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-1">
                <button 
                  onClick={handleLogMeditation}
                  className="win95-btn py-0.5 px-2 font-code-sm text-[10px] text-win-black"
                >
                  +5 MINS
                </button>
                <div className={`text-center font-code-sm text-secondary-fixed font-bold ${isMobile ? 'text-[9px] truncate max-w-[150px]' : 'text-[11px]'}`}>
                  {Math.round((meditationMins / 30) * 100)}% - {meditationMins}/30 MINS
                </div>
              </div>
            </div>
          </div>

          {/* Cassette 4: Water */}
          <div className="win95-window bg-surface-variant p-[2px] flex flex-col relative group transform transition-transform hover:-translate-y-1 hover:shadow-[0_8px_16px_rgba(0,0,0,0.8)]">
            <div className="bg-surface p-2 border border-outline flex flex-col gap-3 h-full">
              <div className="bg-inverse-surface text-inverse-on-surface py-1 px-2 font-code-sm text-[10px] uppercase tracking-wide border-b-2 border-r-2 border-black/20 flex justify-between items-center font-bold">
                <span>SIDE B</span>
                <span>COOLANT.SYS</span>
                <span className="material-symbols-outlined text-[13px]">water_drop</span>
              </div>
              
              <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-[12px] p-2 flex justify-between items-center relative overflow-hidden h-20">
                <div className="w-10 h-10 rounded-full border-4 border-surface-variant bg-surface flex items-center justify-center z-10">
                  <div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-outline-variant"></div>
                  </div>
                </div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-8 bg-surface border-y border-outline-variant flex items-center px-10">
                  <div className="h-6 w-full bg-surface-variant relative overflow-hidden">
                    <div className="absolute left-0 top-0 h-full bg-secondary-fixed-dim opacity-90 transition-all duration-500" style={{ width: `${Math.min((waterLiters / 3.0) * 100, 100)}%` }}></div>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full border-4 border-surface-variant bg-surface flex items-center justify-center z-10">
                  <div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-outline-variant"></div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-1">
                <button 
                  onClick={handleLogWater}
                  className="win95-btn py-0.5 px-2 font-code-sm text-[10px] text-win-black"
                >
                  +250 ML
                </button>
                <div className={`text-center font-code-sm text-secondary-fixed-dim font-bold ${isMobile ? 'text-[9px] truncate max-w-[150px]' : 'text-[11px]'}`}>
                  {Math.round((waterLiters / 2.5) * 100)}% - {waterLiters.toFixed(2)}/2.5 LITERS
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
