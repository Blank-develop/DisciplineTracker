import React from "react";
import { Moon, Sun, Zap } from "lucide-react";
import { useApp } from "../context/AppContext";
import { getRank } from "../utils/helpers";

export default function Header({ activeTab, setActiveTab }) {
  const { darkMode, toggleDark, totalPoints, streak } = useApp();
  const rank = getRank(totalPoints);

  const tabs = [
    { id: "today", label: "Today" },
    { id: "history", label: "History" },
    { id: "stats", label: "Stats" },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-2xl mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Zap size={14} className="text-white fill-white" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white tracking-tight">
              Discipline<span className="text-indigo-500">Tracker</span>
            </span>
          </div>

          {/* Right side: streak + rank + dark mode */}
          <div className="flex items-center gap-3">
            {/* Streak pill */}
            {streak > 0 && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-500 text-xs font-semibold">
                🔥 {streak}d
              </div>
            )}
            {/* Rank */}
            <div className={`text-xs font-semibold ${rank.color} hidden sm:block`}>
              {rank.icon} {rank.label}
            </div>
            {/* Dark mode toggle */}
            <button
              onClick={toggleDark}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>

        {/* Navigation tabs */}
        <div className="flex gap-1 pb-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors relative ${
                activeTab === tab.id
                  ? "text-indigo-600 dark:text-indigo-400"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
