import React, { useState } from 'react';
import type { Project } from '../../types';

interface ProjectsDirectoryProps {
  isMobile?: boolean;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  addXp: (amount: number) => void;
}

export const ProjectsDirectory: React.FC<ProjectsDirectoryProps> = ({
  isMobile = false,
  projects,
  setProjects,
  addXp
}) => {
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newProgress, setNewProgress] = useState(0);
  const [newDueDate, setNewDueDate] = useState('');
  const [newXp, setNewXp] = useState(100);

  const handleIncrementProgress = (projId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projId && p.status === 'IN_PROGRESS') {
        const nextProgress = Math.min(p.progress + 10, 100);
        const isCompleted = nextProgress === 100;
        if (isCompleted) {
          addXp(p.xpReward);
        }
        return {
          ...p,
          progress: nextProgress,
          status: isCompleted ? 'ARCHIVED' : 'IN_PROGRESS' as const
        };
      }
      return p;
    }));
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const imagePlaceholder = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDW34gj2ak5nb2_mmkGA_3doDeTFx2Srm2gw_6ByXC51tuOBeZh6NC2_pMO-rQHzjTUsCl-gsOr9wrHt1x2iRcKvnxyPPrN8e2PIE2_LKwkF1ihld59MEExGU78FX06zJ15CkZT_kE8i1S6BY2TKzsO2JlDSsypiTAMWavV1071cf_9q97acYhsM7VP26gH51mx6Rb4CzkeuqB5ouUA6QRSJrvK4dV6AToQyKWS1aUZVe7APCqbN-8kPren-nYnxrjZ4zdkqemjkAz3';
    
    const newProj: Project = {
      id: `p-${Date.now()}`,
      title: newTitle,
      progress: newProgress,
      dueDate: newDueDate || 'ASAP',
      xpReward: newXp,
      status: newProgress === 100 ? 'ARCHIVED' : 'IN_PROGRESS',
      image: imagePlaceholder,
      rotation: Math.floor(Math.random() * 6) - 3
    };

    setProjects(prev => [...prev, newProj]);
    setShowModal(false);
    setNewTitle('');
    setNewProgress(0);
    setNewDueDate('');
    setNewXp(100);
  };

  return (
    <div className={`select-none bg-background text-on-surface font-body-md min-h-full ${isMobile ? 'p-1 space-y-4' : 'p-4 space-y-6'}`}>
      {/* Pinned corkboard space */}
      <div 
        className={`${isMobile ? 'p-4 gap-4' : 'p-8'} bg-surface-container-lowest min-h-[500px] border inset-border relative overflow-hidden`} 
        style={{ 
          backgroundImage: 'radial-gradient(#3f3139 1px, transparent 1px)', 
          backgroundSize: '20px 20px' 
        }}
      >
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ${isMobile ? 'gap-6' : 'gap-10 lg:gap-14'}`}>
          
          {projects.map(proj => {
            const isArchived = proj.status === 'ARCHIVED';
            return (
              <div 
                key={proj.id}
                onClick={() => handleIncrementProgress(proj.id)}
                className={`polaroid-bg w-full shadow-[5px_5px_15px_rgba(0,0,0,0.8)] border border-outline flex flex-col justify-between hover:rotate-0 hover:z-10 transition-all duration-300 relative group cursor-pointer ${
                  isMobile ? 'p-3 aspect-[3/4]' : 'p-4'
                }`}
                style={{ 
                  transform: isMobile ? 'none' : `rotate(${proj.rotation}deg)`,
                  opacity: isArchived ? 0.75 : 1
                }}
                title={isArchived ? "Archived Project" : "Click to log progress (+10%)"}
              >
                {/* Red pin */}
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full shadow-inner border border-outline z-20 ${
                  isArchived ? 'bg-win-dark-gray' : 'bg-red-500'
                }`}></div>
                
                {/* Image */}
                <div className="w-full h-32 bg-surface-container border border-outline-variant overflow-hidden p-1 relative mb-4">
                  <img 
                    alt={proj.title} 
                    className={`w-full h-full object-cover border border-outline-variant transition-all duration-500 ${
                      isArchived ? 'filter sepia' : 'filter grayscale group-hover:grayscale-0'
                    }`} 
                    src={proj.image}
                  />
                </div>

                {/* Details */}
                <div className="flex-grow flex flex-col justify-end text-surface-container-lowest">
                  <h3 className={`font-headline-os text-[13px] font-bold tracking-tight mb-1 text-black uppercase truncate ${
                    isArchived ? 'line-through opacity-50' : ''
                  }`}>
                    {proj.title}
                  </h3>
                  
                  {/* Progress Bar */}
                  <div className="w-full h-4 border-2 border-surface-variant bg-surface-container-lowest mb-2 relative flex items-center">
                    <div 
                      className={`h-full border-r-2 border-surface-variant transition-all duration-500 ${
                        isArchived ? 'bg-win-dark-gray' : 'bg-secondary-fixed shadow-[0_0_8px_rgba(0,244,254,0.5)]'
                      }`}
                      style={{ width: `${proj.progress}%` }}
                    ></div>
                    <span className="absolute inset-0 flex items-center justify-center font-code-sm text-[9px] text-black font-bold">
                      {proj.progress}%
                    </span>
                  </div>

                  <div className="flex justify-between items-end font-code-sm text-[10px] text-black">
                    <div>
                      <div className="font-bold opacity-60">DUE: {proj.dueDate}</div>
                      <div className="font-bold text-win-dark-gray">+{proj.xpReward} XP</div>
                    </div>
                    <div className={`px-2 py-0.5 border-2 border-surface-variant uppercase text-[9px] font-bold shadow-[2px_2px_0px_#3f3139] ${
                      isArchived ? 'bg-win-dark-gray text-white' : 'bg-primary text-on-primary'
                    }`}>
                      {proj.status}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* New Campaign Placeholder */}
          <div 
            onClick={() => setShowModal(true)}
            className="w-full min-h-[220px] p-4 border-4 border-dashed border-outline-variant flex flex-col items-center justify-center transform hover:scale-[1.02] transition-all duration-300 relative cursor-pointer hover:border-primary hover:shadow-[0_0_20px_rgba(255,173,227,0.2)] bg-surface-container-low/50 group"
          >
            <div className="w-12 h-12 rounded-full border-2 border-outline-variant flex items-center justify-center mb-4 group-hover:border-primary group-hover:bg-primary/10 transition-colors">
              <span className="material-symbols-outlined text-2xl text-outline-variant group-hover:text-primary transition-colors">add</span>
            </div>
            <h3 className="font-headline-os text-[12px] font-bold text-outline-variant group-hover:text-primary uppercase tracking-widest text-center leading-normal">
              Initialize<br/>Campaign
            </h3>
          </div>

        </div>
      </div>

      {/* Window Status Bar */}
      <div className="h-6 bg-surface-variant border inset-border flex items-center px-2 font-code-sm text-[10px] text-on-surface-variant justify-between uppercase">
        <span>{projects.length} Objects</span>
        <span>{Math.max(4.2 - (projects.length * 0.1), 0.5).toFixed(1)} MB Free</span>
      </div>

      {/* Initialize Campaign Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100000]">
          <div className="win95-window w-80 shadow-2xl">
            <div className="win95-titlebar font-headline-os text-[12px] h-6 flex justify-between items-center px-1.5 bg-gradient-to-r from-primary-container to-[#190064] text-white">
              <span>INITIALIZE_CAMPAIGN.EXE</span>
              <button 
                onClick={() => setShowModal(false)}
                className="win95-btn w-4 h-4 flex items-center justify-center text-[10px] font-bold text-win-black"
              >
                X
              </button>
            </div>
            
            <form onSubmit={handleAddProject} className="bg-surface p-4 border inset-border flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="font-code-sm text-[11px] text-primary uppercase font-bold">Campaign Title:</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Build Mobile App"
                  className="bg-[#1c1017] border border-outline-variant text-on-surface p-2 font-code-sm text-xs focus:outline-none focus:border-primary"
                  autoFocus
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-code-sm text-[11px] text-secondary uppercase font-bold">Initial Progress %:</label>
                <input 
                  type="number" min="0" max="100"
                  value={newProgress}
                  onChange={(e) => setNewProgress(parseInt(e.target.value) || 0)}
                  className="bg-[#1c1017] border border-outline-variant text-on-surface p-2 font-code-sm text-xs focus:outline-none focus:border-secondary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-code-sm text-[11px] text-tertiary uppercase font-bold">Due Date:</label>
                <input 
                  type="text" 
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  placeholder="e.g. 12/31/99"
                  className="bg-[#1c1017] border border-outline-variant text-on-surface p-2 font-code-sm text-xs focus:outline-none focus:border-tertiary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-code-sm text-[11px] text-secondary-fixed uppercase font-bold">XP Reward:</label>
                <input 
                  type="number" 
                  value={newXp}
                  onChange={(e) => setNewXp(parseInt(e.target.value) || 100)}
                  className="bg-[#1c1017] border border-outline-variant text-on-surface p-2 font-code-sm text-xs focus:outline-none focus:border-secondary-fixed"
                />
              </div>
              
              <div className="flex justify-end gap-2 mt-2">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="bg-win-gray border border-white/60 win95-btn px-4 py-1.5 font-code-sm text-xs text-win-black"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="bg-win-gray border border-white/60 win95-btn px-4 py-1.5 font-code-sm text-xs text-win-black font-bold text-primary"
                >
                  Pin Board
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
