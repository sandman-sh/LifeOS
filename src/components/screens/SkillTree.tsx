import React, { useRef, useState, useEffect } from 'react';
import type { SkillNode, SkillLine } from '../../types';

interface SkillTreeProps {
  isMobile?: boolean;
  sp: number;
  setSp: React.Dispatch<React.SetStateAction<number>>;
  unlockedSkillIds: string[];
  setUnlockedSkillIds: React.Dispatch<React.SetStateAction<string[]>>;
}

export const SkillTree: React.FC<SkillTreeProps> = ({
  isMobile = false,
  sp,
  setSp,
  unlockedSkillIds,
  setUnlockedSkillIds
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0, scrollLeft: 0, scrollTop: 0 });
  const [hoverNodeId, setHoverNodeId] = useState<string | null>(null);

  // Desktop nodes
  const desktopNodes: SkillNode[] = [
    { id: 'root', title: 'CORE SYNTHESIS', desc: 'The foundation of your digital avatar.', icon: 'psychology', top: 710, left: 960, status: 'root' },
    { id: 'overclock', title: 'OVERCLOCK', desc: 'Increases focus session yield by 15%.', icon: 'bolt', top: 643, left: 1140, status: unlockedSkillIds.includes('overclock') ? 'unlocked' : 'locked', cost: 2 },
    { id: 'deep_state', title: 'DEEP STATE', desc: 'Pomodoro intervals extended automatically.', icon: 'timer', top: 625, left: 1260, status: unlockedSkillIds.includes('deep_state') ? 'unlocked' : 'locked', cost: 3, req: 'OVERCLOCK' },
    { id: 'automation', title: 'AUTOMATION I', desc: 'Routine tasks yield passive XP.', icon: 'memory', top: 540, left: 1200, status: unlockedSkillIds.includes('automation') ? 'unlocked' : 'locked', cost: 5, req: 'OVERCLOCK LVL 2' },
    { id: 'hardware', title: 'HARDWARE UPGRADE', desc: 'Base stamina increased by 20.', icon: 'fitness_center', top: 765, left: 1180, status: unlockedSkillIds.includes('hardware') ? 'unlocked' : 'locked', cost: 2 },
    { id: 'kinetic', title: 'KINETIC LOOP', desc: 'Daily step goal XP multiplier 1.5x.', icon: 'directions_run', top: 765, left: 1300, status: unlockedSkillIds.includes('kinetic') ? 'unlocked' : 'locked', cost: 3, req: 'HARDWARE' },
    { id: 'fuel', title: 'FUEL OPTIMIZATION', desc: 'Macro tracking yields daily bonus.', icon: 'restaurant', top: 840, left: 1250, status: unlockedSkillIds.includes('fuel') ? 'unlocked' : 'locked', cost: 3, req: 'HARDWARE' },
    { id: 'creativity', title: 'SYNTHESIS (CREATIVE)', desc: 'Unlock creative project modules.', icon: 'palette', top: 870, left: 1040, status: unlockedSkillIds.includes('creativity') ? 'unlocked' : 'locked', cost: 3, req: 'CORE SYNTHESIS' }
  ];

  const desktopLines: SkillLine[] = [
    { id: 'l1', fromTop: 750, fromLeft: 1040, width: 120, angle: -20, type: unlockedSkillIds.includes('overclock') ? 'root' : 'inactive' },
    { id: 'l2', fromTop: 750, fromLeft: 1040, width: 150, angle: 10, type: unlockedSkillIds.includes('hardware') ? 'root' : 'inactive' },
    { id: 'l3', fromTop: 750, fromLeft: 1040, width: 140, angle: 60, type: unlockedSkillIds.includes('creativity') ? 'root' : 'inactive' },
    { id: 'l4', fromTop: 675, fromLeft: 1170, width: 100, angle: -10, type: unlockedSkillIds.includes('deep_state') ? 'active' : 'inactive' },
    { id: 'l5', fromTop: 675, fromLeft: 1170, width: 120, angle: -60, type: unlockedSkillIds.includes('automation') ? 'active' : 'inactive' },
    { id: 'l6', fromTop: 797, fromLeft: 1213, width: 90, angle: 0, type: unlockedSkillIds.includes('kinetic') ? 'active' : 'inactive' },
    { id: 'l7', fromTop: 797, fromLeft: 1213, width: 110, angle: 45, type: unlockedSkillIds.includes('fuel') ? 'active' : 'inactive' }
  ];

  // Mobile nodes
  const mobileNodes: SkillNode[] = [
    { id: 'root', title: 'CORE SYNTHESIS', desc: 'The foundation of your digital avatar.', icon: 'person', top: 400, left: 400, status: 'root' },
    { id: 'prod', title: 'PRODUCTIVITY UPGRADE', desc: 'Increases core task outputs.', icon: 'task_alt', top: 250, left: 400, status: unlockedSkillIds.includes('prod') ? 'unlocked' : 'locked', cost: 2 },
    { id: 'fit', title: 'FITNESS SUB-ROUTINE', desc: 'Increases base daily physical stamina.', icon: 'fitness_center', top: 400, left: 240, status: unlockedSkillIds.includes('fit') ? 'unlocked' : 'locked', cost: 3 },
    { id: 'learn', title: 'LEARNING LINK', desc: 'Accelerates reading assimilation rates.', icon: 'school', top: 400, left: 560, status: unlockedSkillIds.includes('learn') ? 'unlocked' : 'locked', cost: 4 },
    { id: 'deep_work', title: 'DEEP WORK OVERCLOCK', desc: 'Pomodoro intervals automatically yield double XP.', icon: 'timer', top: 150, left: 400, status: unlockedSkillIds.includes('deep_work') ? 'unlocked' : 'locked', cost: 5, req: 'PRODUCTIVITY UPGRADE' }
  ];

  const mobileLines: SkillLine[] = [
    { id: 'ml1', fromTop: 270, fromLeft: 400, width: 130, angle: 90, type: unlockedSkillIds.includes('prod') ? 'active' : 'inactive' },
    { id: 'ml2', fromTop: 400, fromLeft: 240, width: 160, angle: 0, type: unlockedSkillIds.includes('fit') ? 'active' : 'inactive' },
    { id: 'ml3', fromTop: 400, fromLeft: 400, width: 160, angle: 0, type: unlockedSkillIds.includes('learn') ? 'active' : 'inactive' },
    { id: 'ml4', fromTop: 170, fromLeft: 400, width: 80, angle: 90, type: unlockedSkillIds.includes('deep_work') ? 'active' : 'inactive' }
  ];

  useEffect(() => {
    resetZoom();
  }, [isMobile]);

  const resetZoom = () => {
    if (viewportRef.current) {
      if (isMobile) {
        viewportRef.current.scrollLeft = 400 - (viewportRef.current.clientWidth / 2);
        viewportRef.current.scrollTop = 380 - (viewportRef.current.clientHeight / 2);
      } else {
        viewportRef.current.scrollLeft = 960 - (viewportRef.current.clientWidth / 2) + 40;
        viewportRef.current.scrollTop = 710 - (viewportRef.current.clientHeight / 2) + 40;
      }
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (viewportRef.current) {
      setIsPanning(true);
      panStart.current = {
        x: e.clientX,
        y: e.clientY,
        scrollLeft: viewportRef.current.scrollLeft,
        scrollTop: viewportRef.current.scrollTop
      };
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPanning || !viewportRef.current) return;
    const dx = e.clientX - panStart.current.x;
    const dy = e.clientY - panStart.current.y;
    viewportRef.current.scrollLeft = panStart.current.scrollLeft - dx;
    viewportRef.current.scrollTop = panStart.current.scrollTop - dy;
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const unlockSkill = (id: string, cost: number) => {
    if (sp >= cost) {
      setSp(s => s - cost);
      setUnlockedSkillIds(prev => [...prev, id]);
    } else {
      alert("Not enough Skill Points (SP)!");
    }
  };

  // MOBILE LAYOUT
  if (isMobile) {
    return (
      <div className="flex flex-col h-[550px] relative select-none bg-surface-dim text-on-surface">
        
        {/* SP & Controls Header */}
        <div className="px-3 py-2 flex justify-between items-center border-b border-outline-variant bg-surface-container shrink-0">
          <div className="flex flex-col">
            <span className="font-code-sm text-[10px] text-on-surface-variant uppercase">Available SP</span>
            <span className="font-headline-os-mobile text-headline-os-mobile text-secondary-fixed-dim font-bold">{sp}</span>
          </div>
          <button 
            onClick={resetZoom}
            className="bg-[#C0C0C0] border border-white border-r border-b border-[#333] active:translate-y-px px-3 py-1 font-code-sm text-xs text-black uppercase flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[14px]">center_focus_strong</span>
            Reset View
          </button>
        </div>

        {/* Viewport for pan/zoom */}
        <div 
          ref={viewportRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="w-full flex-1 overflow-auto cursor-grab active:cursor-grabbing relative skill-tree-container"
        >
          <div 
            className="w-[800px] h-[800px] bg-background relative"
            style={{
              backgroundImage: 'linear-gradient(#241820 1px, transparent 1px), linear-gradient(90deg, #241820 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          >
            {/* Render lines */}
            {mobileLines.map(line => (
              <div 
                key={line.id}
                className={`absolute ${line.type === 'active' ? 'bg-[#00dce5] shadow-[0_0_8px_#00dce5]' : 'bg-[#56414e] opacity-40'}`}
                style={{
                  top: `${line.fromTop}px`,
                  left: `${line.fromLeft}px`,
                  width: `${line.width}px`,
                  transform: `rotate(${line.angle}deg)`,
                  height: '2px',
                  transformOrigin: '0 50%',
                  zIndex: 5
                }}
              />
            ))}

            {/* Render nodes */}
            {mobileNodes.map(node => {
              const isRoot = node.status === 'root';
              const isUnlocked = node.status === 'unlocked' || isRoot || unlockedSkillIds.includes(node.id);
              
              return (
                <div 
                  key={node.id}
                  onClick={() => setHoverNodeId(hoverNodeId === node.id ? null : node.id)}
                  className={`absolute rounded transition-all duration-200 border-2 flex items-center justify-center cursor-pointer ${
                    isRoot 
                      ? 'w-12 h-12 bg-black border-primary-container shadow-[0_0_12px_#ffade3] text-primary' 
                      : isUnlocked 
                        ? 'w-10 h-10 bg-black border-secondary-fixed-dim shadow-[0_0_10px_#00dce5] text-secondary-fixed-dim' 
                        : 'w-10 h-10 bg-surface-container-highest border-outline text-outline opacity-65'
                  }`}
                  style={{
                    top: `${node.top - 20}px`,
                    left: `${node.left - 20}px`,
                    zIndex: 10
                  }}
                >
                  <span className="material-symbols-outlined text-[20px]">{node.icon}</span>

                  {/* Mobile Tooltip */}
                  {hoverNodeId === node.id && (
                    <div 
                      onMouseDown={e => e.stopPropagation()}
                      className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-[#C0C0C0] p-0.5 border border-white border-r-[#333] border-b-[#333] z-[100] w-48 text-left text-black shadow-lg"
                    >
                      <div className="bg-black p-2 text-white border border-inset border-[#808080]">
                        <h4 className="font-headline-os text-[10px] font-bold text-primary mb-0.5">{node.title}</h4>
                        <p className="font-body-sm text-[9px] text-on-surface-variant leading-tight mb-1.5">{node.desc}</p>
                        {isRoot ? (
                          <div className="font-code-sm text-[8px] text-tertiary">MAX</div>
                        ) : isUnlocked ? (
                          <div className="font-code-sm text-[8px] text-secondary-fixed-dim">UNLOCKED</div>
                        ) : (
                          <div className="flex flex-col gap-1 border-t border-white/20 pt-1 mt-1">
                            {node.req && <div className="font-code-sm text-[8px] text-error font-bold">REQ: {node.req}</div>}
                            <div className="font-code-sm text-[8px] text-tertiary font-bold">COST: {node.cost} SP</div>
                            <button
                              onClick={(e) => { e.stopPropagation(); unlockSkill(node.id, node.cost || 0); }}
                              className="w-full bg-[#C0C0C0] border border-white border-r border-b border-[#333] text-black font-bold text-[9px] py-0.5 active:translate-y-px hover:bg-primary hover:text-white"
                            >
                              UNLOCK
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              );
            })}

          </div>
        </div>

      </div>
    );
  }

  // DESKTOP LAYOUT
  return (
    <div className="flex flex-col h-[600px] relative select-none bg-surface-container-lowest text-on-surface">
      {/* Top Status Bar */}
      <div className="absolute top-0 left-0 w-full bg-surface-container-highest border-b border-surface-variant p-2 z-30 flex justify-between items-center font-code-sm text-[11px]">
        <div className="flex gap-4">
          <span className="text-tertiary font-bold">SP (Skill Points): <span className="text-white bg-[#00f4fe]/20 px-2 py-0.5 rounded">{sp}</span></span>
          <span className="text-outline uppercase">Unlocked Nodes: {unlockedSkillIds.length} / {desktopNodes.length}</span>
        </div>
        <div>
          <button 
            onClick={resetZoom}
            className="bg-win-gray border border-white/60 text-win-black font-bold px-2 py-0.5 active:translate-y-px text-[10px]"
          >
            RESET VIEW
          </button>
        </div>
      </div>

      {/* Viewport for pan/zoom */}
      <div 
        ref={viewportRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="w-full h-full overflow-auto cursor-grab active:cursor-grabbing relative mt-9 os-scrollbar"
      >
        <div 
          id="tree-canvas"
          className="w-[2000px] h-[1500px] bg-background relative"
          style={{
            backgroundImage: `
              linear-gradient(rgba(63, 49, 57, 0.25) 1px, transparent 1px),
              linear-gradient(90deg, rgba(63, 49, 57, 0.25) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            backgroundPosition: 'center center'
          }}
        >
          {/* Connections (Lines) */}
          {desktopLines.map(line => (
            <div
              key={line.id}
              className={`absolute tree-line ${
                line.type === 'root' 
                  ? 'bg-primary shadow-[0_0_10px_#ff4fd8]' 
                  : line.type === 'active' 
                    ? 'bg-secondary-fixed shadow-[0_0_8px_#63f7ff]' 
                    : 'bg-outline-variant opacity-40'
              }`}
              style={{
                top: `${line.fromTop}px`,
                left: `${line.fromLeft}px`,
                width: `${line.width}px`,
                transform: `rotate(${line.angle}deg)`,
                height: line.type === 'root' ? '4px' : line.type === 'active' ? '3px' : '2px',
                transformOrigin: '0 50%',
                zIndex: 5
              }}
            ></div>
          ))}

          {/* Nodes */}
          {desktopNodes.map(node => {
            const isRoot = node.status === 'root';
            const isUnlocked = node.status === 'unlocked' || isRoot || unlockedSkillIds.includes(node.id);
            
            return (
              <div
                key={node.id}
                onMouseEnter={() => setHoverNodeId(node.id)}
                onMouseLeave={() => setHoverNodeId(null)}
                className={`tree-node flex items-center justify-center rounded-full transition-all duration-200 border-2 select-none absolute ${
                  isRoot 
                    ? 'w-20 h-20 bg-surface-container-low border-primary text-primary shadow-[0_0_20px_#ff4fd8]' 
                    : isUnlocked
                      ? 'w-16 h-16 bg-surface-container-low border-secondary-fixed text-secondary-fixed shadow-[0_0_15px_rgba(99,247,255,0.4)] hover:shadow-[0_0_25px_rgba(99,247,255,0.8)] hover:scale-110'
                      : 'w-16 h-16 bg-surface-container-highest border-outline text-outline opacity-60 hover:opacity-90 hover:scale-105'
                }`}
                style={{
                  top: `${node.top}px`,
                  left: `${node.left}px`,
                  zIndex: 10
                }}
              >
                <span className="material-symbols-outlined text-[28px]">
                  {node.icon}
                </span>

                {/* Tooltip Overlay */}
                {hoverNodeId === node.id && (
                  <div 
                    className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 bg-surface border-2 border-white/60 p-2 shadow-2xl z-[100] w-52 text-left"
                    style={{
                      boxShadow: '4px 4px 12px rgba(0,0,0,0.8)',
                      borderRightColor: '#404040',
                      borderBottomColor: '#404040',
                    }}
                  >
                    <div className="bg-black p-2 border border-outline-variant">
                      <div className={`font-headline-os text-[12px] font-bold mb-1 ${
                        isRoot ? 'text-primary' : isUnlocked ? 'text-secondary-fixed' : 'text-outline'
                      }`}>
                        {node.title}
                      </div>
                      <div className="font-body-sm text-[11px] text-on-surface-variant leading-tight mb-2">
                        {node.desc}
                      </div>
                      {isRoot ? (
                        <div className="font-code-sm text-[9px] text-tertiary">LVL MAX</div>
                      ) : isUnlocked ? (
                        <div className="font-code-sm text-[9px] text-secondary-fixed-dim">UNLOCKED</div>
                      ) : (
                        <div className="flex flex-col gap-1 border-t border-white/20 pt-1 mt-1">
                          {node.req && <div className="font-code-sm text-[9px] text-error font-bold">REQ: {node.req}</div>}
                          <div className="font-code-sm text-[9px] text-tertiary font-bold">COST: {node.cost} SP</div>
                          <button
                            onMouseDown={(e) => e.stopPropagation()}
                            onClick={() => unlockSkill(node.id, node.cost || 0)}
                            className="w-full bg-win-gray border border-white/60 text-win-black font-bold text-[10px] py-1 active:translate-y-px hover:bg-primary-container hover:text-white"
                          >
                            UNLOCK
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
