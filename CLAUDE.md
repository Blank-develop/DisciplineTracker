# DisciplineTracker — Claude Context

## What is this app?
A gamified daily discipline / habit tracking web app built with React + Tailwind CSS.
Users add tasks, assign difficulty levels, earn points, track streaks, and level up.
All data is persisted in **localStorage** (no backend required).

---

## Tech Stack
| Layer     | Tech                          |
|-----------|-------------------------------|
| Frontend  | React 18 (hooks, context)     |
| Styling   | Tailwind CSS v3               |
| Charts    | Recharts                      |
| Icons     | Lucide React                  |
| Storage   | Browser localStorage          |
| Dates     | date-fns                      |

---

## Folder Structure
```
task-app/
├── public/
│   └── index.html              # App shell HTML
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Top nav bar (tabs, dark mode toggle, streak/rank)
│   │   ├── TodayView.jsx       # Main today tab (DailyScore + task list)
│   │   ├── HistoryView.jsx     # Past days accordion list
│   │   ├── StatsView.jsx       # Charts, rank progress, difficulty breakdown
│   │   ├── DailyScore.jsx      # Score cards + progress bars
│   │   ├── TaskCard.jsx        # Individual task row (toggle/edit/delete)
│   │   └── TaskModal.jsx       # Add / Edit task modal
│   ├── context/
│   │   └── AppContext.jsx      # Global state (useReducer) + localStorage sync
│   ├── utils/
│   │   ├── constants.js        # DIFFICULTIES config, RANKS, LS_KEY
│   │   └── helpers.js          # Pure helper functions
│   ├── App.jsx                 # Root component + tab routing
│   ├── index.js                # React DOM entry point
│   └── index.css               # Tailwind directives + custom keyframes
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── CLAUDE.md                   # This file
```

---

## Key Concepts

### Points System
| Difficulty  | Points |
|-------------|--------|
| Very Easy   | 1      |
| Easy        | 2      |
| Medium      | 5      |
| Hard        | 10     |
| Very Hard   | 20     |

### Rank System (lifetime points)
| Rank        | Min Points |
|-------------|------------|
| 🌱 Novice    | 0          |
| ⚡ Apprentice | 50        |
| 🔥 Adept     | 150        |
| 💎 Expert    | 350        |
| 👑 Master    | 700        |
| 🌟 Grandmaster | 1500    |

### Streak Logic
- Calculated from history records (days with ≥ 1 completed task)
- Breaks if most recent active day was more than 1 day ago

### Data Model (localStorage key: `discipline_tracker_v1`)
```js
{
  tasks: [
    {
      id: string,          // uid()
      title: string,
      description: string,
      difficulty: "very-easy" | "easy" | "medium" | "hard" | "very-hard",
      completed: boolean,
      date: string,        // "YYYY-MM-DD"
      createdAt: number,   // Date.now()
      completedAt: number | null,
    }
  ],
  totalPoints: number,     // lifetime accumulated points
  darkMode: boolean,
}
```

---

## Running Locally
```bash
npm install
npm start        # dev server at http://localhost:3000
npm run build    # production build → /build
```

---

## Development Notes
- **State**: All app state lives in `AppContext.jsx` via `useReducer`. Don't use local component state for task data.
- **Adding features**: New task fields → update the reducer `ADD_TASK` case + `TaskModal.jsx` form.
- **Styling**: Use Tailwind utilities only. Custom animations are defined in `index.css` and `tailwind.config.js`.
- **Dark mode**: Controlled by `darkMode` state → toggles `dark` class on `<html>`. All components use `dark:` variants.
- **No backend**: This is an MVP using localStorage. To add a backend, swap `localStorage.getItem/setItem` in `AppContext.jsx` with API calls.
