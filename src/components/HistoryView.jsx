import React, { useState } from "react";
import { ChevronDown, ChevronUp, Calendar } from "lucide-react";
import { useApp } from "../context/AppContext";
import { DIFFICULTIES } from "../utils/constants";
import { formatDate, getPoints } from "../utils/helpers";
import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";

export default function HistoryView() {
  const { tasks, history } = useApp();
  const [expanded, setExpanded] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  // Only show past days (not today)
  const today = new Date().toISOString().slice(0, 10);
  const pastHistory = history.filter((h) => h.date !== today);

  if (pastHistory.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
          <Calendar size={24} className="text-slate-400" />
        </div>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">No history yet</p>
        <p className="text-xs text-slate-400 mt-1">Complete tasks today and come back tomorrow!</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-2">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Past Days
        </h2>

        {pastHistory.map((day) => {
          const dayTasks = tasks.filter((t) => t.date === day.date);
          const isOpen = expanded === day.date;
          const pct = day.totalCount > 0 ? Math.round((day.completedCount / day.totalCount) * 100) : 0;

          return (
            <div
              key={day.date}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              {/* Day header — click to expand */}
              <button
                className="w-full flex items-center gap-3 p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors text-left"
                onClick={() => setExpanded(isOpen ? null : day.date)}
              >
                {/* Completion dot */}
                <div
                  className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                    pct === 100 ? "bg-emerald-500" : pct > 0 ? "bg-yellow-500" : "bg-slate-300 dark:bg-slate-600"
                  }`}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {formatDate(day.date)}
                    </span>
                    <span className="text-xs text-indigo-500 font-semibold">+{day.points} pts</span>
                  </div>
                  {/* Mini progress bar */}
                  <div className="mt-1.5 h-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${pct === 100 ? "bg-emerald-500" : "bg-indigo-400"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 mt-0.5 block">
                    {day.completedCount}/{day.totalCount} tasks · {pct}% complete
                  </span>
                </div>

                {isOpen ? (
                  <ChevronUp size={14} className="text-slate-400 flex-shrink-0" />
                ) : (
                  <ChevronDown size={14} className="text-slate-400 flex-shrink-0" />
                )}
              </button>

              {/* Expanded task list */}
              {isOpen && (
                <div className="px-4 pb-4 space-y-2 border-t border-slate-100 dark:border-slate-700 pt-3 animate-fade-in">
                  {dayTasks.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-2">No tasks recorded.</p>
                  ) : (
                    dayTasks.map((task) => (
                      <TaskCard key={task.id} task={task} onEdit={setEditingTask} />
                    ))
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {editingTask && (
        <TaskModal task={editingTask} onClose={() => setEditingTask(null)} />
      )}
    </>
  );
}
