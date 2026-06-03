export interface OSWindow {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  deviceType: 'DESKTOP' | 'MOBILE';
  icon: string;
}

export interface SubTask {
  id: string;
  title: string;
  done: boolean;
}

export interface Quest {
  id: string;
  title: string;
  desc: string;
  xp: number;
  stars: number;
  category: 'main' | 'side' | 'daily';
  tag: string;
  icon: string;
  subTasks: SubTask[];
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  days: boolean[]; // Monday-Sunday (7 days)
}

export interface Project {
  id: string;
  title: string;
  progress: number;
  dueDate: string;
  xpReward: number;
  status: 'IN_PROGRESS' | 'ARCHIVED';
  image: string;
  rotation: number;
}

export interface ChatMessage {
  sender: 'COACH' | 'USER' | 'SYSTEM';
  time: string;
  text: string;
}

export interface SkillNode {
  id: string;
  title: string;
  desc: string;
  icon: string;
  top: number;
  left: number;
  cost?: number;
  req?: string;
  status: 'locked' | 'unlocked' | 'root';
}

export interface SkillLine {
  id: string;
  fromTop: number;
  fromLeft: number;
  width: number;
  angle: number;
  type: 'root' | 'active' | 'inactive';
}


