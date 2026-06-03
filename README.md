# 🌌 LifeOS

A gamified, retro-cyberpunk personal dashboard and operating system simulator. **LifeOS** transforms your daily tasks, habits, projects, wellness, and self-improvement into an immersive role-playing game (RPG) experience. Manage your life, upgrade your stats, and defeat your personal "Mega-Bosses" in a nostalgically styled Windows-95-meets-cyberpunk desktop interface.

---

## 🚀 Live Demo & Repository
* **Repository**: [https://github.com/sandman-sh/LifeOS.git](https://github.com/sandman-sh/LifeOS.git)
* **Local Server**: `http://localhost:5173/`

---

## 🎨 Design Aesthetics & Theme

LifeOS is crafted with an immersive retro-futuristic aesthetic featuring:
* **Win95-Style Desktop Simulator**: Movable and draggable desktop icons, layered window windows, taskbar utility, and clean windows-style navigation.
* **Vaporwave & Synthwave Atmosphere**: Custom scrolling grids, sunset sun visuals, ambient floating particle animations, and a rich, tailored dark-mode palette.
* **CRT Screen Scanlines Overlay**: Optional vintage CRT monitor overlay to make the screen feel like a retro cyberdeck console.
* **Responsive Mobile Shell**: An alternate layout styled like a retro mobile terminal for compact viewports.

---

## 🛠️ The Core Windows (Features)

### 📊 1. Life.exe Dashboard
* **RPG Character Stats**: Monitor your Level, Experience Points (XP), and current Skill Points (SP).
* **Attribute Bars**: Track core stats like **Strength (STR)**, **Intelligence (INT)**, and **Focus (FOC)**.
* **Consumables Inventory**: Keep stock of coffee counts and focus potions to boost productivity.
* **Mission Checklists**: A central hub showing daily challenges and high-priority milestones.

### ⚔️ 2. Quest Log
* **Quest Categorization**: Separate your tasks into **Main Quests** (critical projects), **Side Quests** (quick tasks), and **Dailies** (habitual tasks).
* **XP Rewards**: Gain experience points for completing individual sub-tasks and major quests.
* **The Mega-Boss (Launch Startup)**: Complete tasks to damage the boss's HP. Gaining levels unlocks stat upgrades to help defeat it!

### 📂 3. Projects Directory
* **Interactive Project Folders**: Track active software, design, or creative projects.
* **Progress Tracking**: Clear visual progress percentages and target deadlines for each directory.
* **Archival System**: Store completed work in an archived folder to preserve your productivity history.

### ⚡ 4. Skill Tree Upgrade
* **RPG-Style Skills**: Spend gained Skill Points (SP) to unlock custom developer/productivity skills like *Overclock*, *Deep State*, *Hardware Sync*, *Kinetic Core*, and *Fuel Intake*.
* **Node Unlock Path**: Progressively unlock higher-level skills as your core stats upgrade.

### 📅 5. Habit Matrix
* **Consistency Tracking**: Monitor your recurring daily habits (e.g., Hydration Protocol, Code Practice) across a weekly calendar grid.
* **Daily Indicators**: Instantly mark completions to build positive streaks.

### 🧘 6. Wellness Diagnostics
* **State Diagnostics**: Log your Sleep (minutes), Workout (minutes), Meditation (minutes), and Water Intake (liters).
* **Stat Synchronization**: Directly impacts your stress, calm, focus levels, and your AI Companion's energy.

### 🤖 7. AI Companion Center
* **Virtual Pet Coach**: Interact with your personal coach bot (e.g., `Dragon_V2`).
* **Pet Status**: Keep your pet happy and energized through healthy daily habits and regular wellness diagnostics.
* **Productivity Console**: Check the ongoing system feed warning you of prolonged screen sessions or recommending bio-breaks.

---

## 💻 Tech Stack

* **Core Framework**: React 19 (TypeScript)
* **Build System**: Vite
* **Styling**: Tailwind CSS & PostCSS
* **Code Standard**: ESLint + TypeScript strict checks

---

## 🏃 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/sandman-sh/LifeOS.git
   cd LifeOS
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```

### Development Server
Run the project in development mode:
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

### Build & Deploy
Compile the production build:
```bash
npm run build
```
Preview the production build locally:
```bash
npm run preview
```

---

## 📄 License
This project is open-source and available under the MIT License.
