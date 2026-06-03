import React, { useState, useEffect } from 'react';
import type { OSWindow } from '../types';

interface TaskbarProps {
  windows: OSWindow[];
  activeWindowId: string | null;
  onStartAction: (id: string) => void;
  onToggleWindow: (id: string) => void;
}

export const Taskbar: React.FC<TaskbarProps> = ({
  windows,
  activeWindowId,
  onStartAction,
  onToggleWindow
}) => {
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [time, setTime] = useState('');

  // Clock Update
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      let hours = date.getHours();
      const minutes = date.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      const minStr = minutes < 10 ? '0' + minutes : minutes;
      setTime(`${hours}:${minStr} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className="fixed bottom-0 left-0 w-full h-[32px] bg-win-gray border-t-2 border-white flex justify-between items-center px-1 z-[9999] select-none"
      style={{ boxShadow: 'inset 0 1px 0 #dfdfdf' }}
    >
      <div className="flex gap-1 h-full py-1 items-center relative">
        {/* START Button */}
        <button
          onClick={() => setStartMenuOpen(!startMenuOpen)}
          className={`h-full border-t border-l border-white border-r border-b border-[#404040] font-headline-os text-[12px] font-bold px-2 flex items-center gap-1.5 shadow-[inset_1px_1px_0_#dfdfdf,inset_-1px_-1px_0_#808080] active:border-t-[#404040] active:border-l-[#404040] active:border-r-white active:border-b-white text-black ${
            startMenuOpen ? 'border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-[#d5d5d5]' : ''
          }`}
        >
          <div className="w-3.5 h-3.5 bg-primary-container rounded-sm shadow-[0_0_6px_rgba(255,79,216,0.8)] border border-white/40"></div>
          START
        </button>

        {/* Start Menu */}
        {startMenuOpen && (
          <div 
            className="absolute bottom-[30px] left-0 w-60 bg-win-gray border-2 border-white flex flex-col p-1 shadow-2xl z-[10000]"
            style={{
              borderRightColor: '#404040',
              borderBottomColor: '#404040',
              boxShadow: '2px 2px 20px rgba(0,0,0,0.6)'
            }}
          >
            {/* Sidebar band */}
            <div className="flex">
              <div className="w-8 bg-gradient-to-t from-[#190064] to-primary-container text-white flex items-end justify-center py-2 shrink-0">
                <span className="font-headline-os text-[12px] font-bold origin-bottom-left -rotate-90 whitespace-nowrap tracking-wider select-none translate-x-[4px] translate-y-[-10px]">
                  Life.exe OS
                </span>
              </div>
              <div className="flex-1 flex flex-col pl-1 font-code-sm text-[11px] text-win-black">
                <div className="px-2 py-1 text-win-dark-gray border-b border-white/50 mb-1 font-bold">PROGRAMS</div>
                {windows.map((win) => (
                  <button
                    key={win.id}
                    onClick={() => {
                      onStartAction(win.id);
                      setStartMenuOpen(false);
                    }}
                    className="flex items-center gap-2.5 px-3 py-1.5 hover:bg-gradient-to-r hover:from-primary-container hover:to-[#190064] hover:text-white text-left w-full rounded-none"
                  >
                    <span className="material-symbols-outlined text-[16px]">{win.icon}</span>
                    <span className="truncate">{win.title}</span>
                  </button>
                ))}
                
                <div className="border-t border-white/50 my-1"></div>
                <button
                  onClick={() => {
                    // Refresh app or reset
                    window.location.reload();
                  }}
                  className="flex items-center gap-2.5 px-3 py-1.5 hover:bg-gradient-to-r hover:from-primary-container hover:to-[#190064] hover:text-white text-left w-full rounded-none"
                >
                  <span className="material-symbols-outlined text-[16px]">restart_alt</span>
                  <span>Restart OS</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="w-[1.5px] bg-white h-5 mx-1 border-r border-win-dark-gray"></div>

        {/* Taskbar Window Tabs */}
        <div className="flex gap-1 overflow-x-auto scrollbar-none max-w-[calc(100vw-220px)] h-full items-center">
          {windows.filter(w => w.isOpen).map((win) => {
            const isActive = win.id === activeWindowId && !win.isMinimized;
            return (
              <button
                key={win.id}
                onClick={() => onToggleWindow(win.id)}
                className={`h-full max-w-[140px] px-2 flex items-center gap-1.5 text-win-black border font-code-sm text-[11px] truncate shadow-[inset_1px_1px_0_#dfdfdf,inset_-1px_-1px_0_#808080] ${
                  isActive
                    ? 'border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-[#dfdfdf] pl-[9px] pt-[3px]'
                    : 'border-t-white border-l-white border-r-[#404040] border-b-[#404040]'
                }`}
                style={{
                  boxShadow: isActive 
                    ? 'inset 1px 1px 0px #808080, inset -1px -1px 0px #DFDFDF'
                    : 'inset 1px 1px 0px #DFDFDF, inset -1px -1px 0px #808080'
                }}
              >
                <span className="material-symbols-outlined text-[14px] shrink-0 text-win-black">{win.icon}</span>
                <span className="truncate">{win.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clock and Tray */}
      <div 
        className="bg-win-gray border-t border-l border-win-dark-gray border-r border-b border-white h-[22px] px-2 flex items-center gap-2 font-code-sm text-[11px] text-win-black shadow-[inset_1px_1px_0_#404040,inset_-1px_-1px_0_#dfdfdf]"
      >
        <span className="material-symbols-outlined text-[13px] text-primary neon-glow-primary animate-pulse">bolt</span>
        <span className="material-symbols-outlined text-[13px] text-secondary-fixed">volume_up</span>
        <span className="font-bold">{time}</span>
      </div>
    </div>
  );
};
