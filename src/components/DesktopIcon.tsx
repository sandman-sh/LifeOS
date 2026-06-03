import React, { useRef, useState, useEffect } from 'react';

interface DesktopIconProps {
  id: string;
  title: string;
  icon: string;
  x: number;
  y: number;
  onOpen: () => void;
  onMove: (id: string, x: number, y: number) => void;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({ id, title, icon, x, y, onOpen, onMove }) => {
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const iconStart = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    iconStart.current = { x, y };
    e.preventDefault();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      onMove(id, iconStart.current.x + dx, iconStart.current.y + dy);
    };

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, x, y, id, onMove]);

  return (
    <div 
      className={`absolute flex flex-col items-center justify-center w-20 h-20 p-1.5 cursor-pointer rounded select-none group hover:bg-white/10 active:bg-white/20 transition-colors ${
        isDragging ? 'opacity-80 scale-95' : ''
      }`}
      style={{ 
        left: `${x}px`, 
        top: `${y}px`,
        zIndex: isDragging ? 1000 : 20,
        touchAction: 'none'
      }}
      onMouseDown={handleMouseDown}
      onDoubleClick={onOpen}
      onTouchStart={onOpen} // Fallback double tap/click on mobile shell
    >
      <div className="w-10 h-10 flex items-center justify-center bg-black/40 border border-secondary-fixed/30 rounded-sm group-hover:border-primary group-hover:neon-box-primary transition-all duration-100 mb-0.5 pointer-events-none">
        <span className="material-symbols-outlined text-secondary-fixed text-[24px] group-hover:text-primary group-hover:neon-glow-primary transition-all duration-100">
          {icon}
        </span>
      </div>
      <span className="font-code-sm text-[10px] font-bold text-center text-on-surface truncate w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] px-0.5 pointer-events-none">
        {title}
      </span>
    </div>
  );
};
