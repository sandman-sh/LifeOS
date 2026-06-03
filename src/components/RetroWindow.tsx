import React, { useRef, useState, useEffect } from 'react';

interface RetroWindowProps {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  isActive: boolean;
  onFocus: () => void;
  onMinimize: () => void;
  onClose: () => void;
  onMove: (x: number, y: number) => void;
  onResize: (width: number, height: number) => void;
  children: React.ReactNode;
}

export const RetroWindow: React.FC<RetroWindowProps> = ({
  title,
  isOpen,
  isMinimized,
  zIndex,
  position,
  size,
  isActive,
  onFocus,
  onMinimize,
  onClose,
  onMove,
  onResize,
  children
}) => {
  const windowRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const windowStart = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ w: 0, h: 0, clientX: 0, clientY: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    // Only drag with left click on the titlebar, and not on buttons
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('.os-button')) return;

    onFocus();
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    windowStart.current = { x: position.x, y: position.y };
    e.preventDefault();
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    onFocus();
    setIsResizing(true);
    resizeStart.current = {
      w: size.width,
      h: size.height,
      clientX: e.clientX,
      clientY: e.clientY
    };
    e.preventDefault();
    e.stopPropagation();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const dx = e.clientX - dragStart.current.x;
        const dy = e.clientY - dragStart.current.y;
        
        let newX = windowStart.current.x + dx;
        let newY = windowStart.current.y + dy;

        if (newY < 0) newY = 0;
        onMove(newX, newY);
      } else if (isResizing) {
        const dw = e.clientX - resizeStart.current.clientX;
        const dh = e.clientY - resizeStart.current.clientY;

        const newW = Math.max(320, resizeStart.current.w + dw);
        const newH = Math.max(240, resizeStart.current.h + dh);
        onResize(newW, newH);
      }
    };

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
      }
      if (isResizing) {
        setIsResizing(false);
      }
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, onMove, onResize]);

  if (!isOpen || isMinimized) return null;

  return (
    <div
      ref={windowRef}
      onClick={onFocus}
      className={`absolute os-window flex flex-col transition-shadow duration-75 select-none`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        maxWidth: 'calc(100vw - 20px)',
        maxHeight: 'calc(100vh - 50px)',
        zIndex: zIndex,
        boxShadow: isActive 
          ? 'inset 1.5px 1.5px 0px #DFDFDF, inset -1.5px -1.5px 0px #808080, 4px 4px 16px rgba(255, 173, 227, 0.25)' 
          : 'inset 1.5px 1.5px 0px #DFDFDF, inset -1.5px -1.5px 0px #808080, 2px 2px 8px rgba(0,0,0,0.4)',
      }}
    >
      {/* Titlebar */}
      <div
        onMouseDown={handleMouseDown}
        className={`os-titlebar font-code-sm text-[12px] h-6 cursor-move select-none flex justify-between items-center px-1.5 ${
          isActive 
            ? 'bg-gradient-to-r from-primary-container to-[#190064] text-white' 
            : 'bg-win-dark-gray text-gray-300'
        }`}
      >
        <span className="font-bold truncate pr-4">{title}</span>
        <div className="flex gap-1">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="os-button w-4 h-4 text-[10px] font-bold text-win-black flex items-center justify-center"
            title="Minimize"
          >
            _
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="os-button w-4 h-4 text-[10px] font-bold text-win-black flex items-center justify-center"
            title="Close"
          >
            X
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-surface text-on-surface p-1 overflow-hidden relative">
        <div className="w-full h-full overflow-y-auto os-scrollbar">
          {children}
        </div>
      </div>

      {/* Resizer Handle */}
      <div
        onMouseDown={handleResizeMouseDown}
        className="absolute bottom-[2px] right-[2px] w-3 h-3 cursor-se-resize flex items-end justify-end z-[50] select-none pointer-events-auto"
      >
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="text-win-dark-gray opacity-80">
          <line x1="6" y1="0" x2="6" y2="8" stroke="currentColor" strokeWidth="1"/>
          <line x1="4" y1="2" x2="4" y2="8" stroke="currentColor" strokeWidth="1"/>
          <line x1="2" y1="4" x2="2" y2="8" stroke="currentColor" strokeWidth="1"/>
        </svg>
      </div>
    </div>
  );
};
