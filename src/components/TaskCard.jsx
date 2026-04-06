import React, { useState } from "react";
import { Check, Pencil, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { useApp } from "../context/AppContext";
import { DIFFICULTIES } from "../utils/constants";
import { getPoints } from "../utils/helpers";

export default function TaskCard({ task, onEdit }) {
  const { toggleTask, deleteTask } = useApp();
  const [expanded, setExpanded] = useState(false);
  const diff = DIFFICULTIES[task.difficulty];

  const handleToggle = () => toggleTask(task.id);
  const handleDelete = (e) => {
    e.stopPropagation();
    deleteTask(task.id);
  };
  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(task);
  };

  return (
    <div
      className={`group rounded-2xl border transition-all duration-200 ${
        task.completed
          ? "bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/50 opacity-75"
          : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-sm"
      }`}
    >
      <div className="flex items-start gap-3 p-4">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-150 ${
            task.completed
              ? "bg-emerald-500 border-emerald-500"
              : "border-slate-300 dark:border-slate-600 hover:border-indigo-400"
          }`}
          aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
        >
          {task.completed && <Check size={11} className="text-white stroke-[3]" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <p
                className={`text-sm font-medium leading-snug transition-all ${
                  task.completed
                    ? "line-through text-slate-400 dark:text-slate-500"
                    : "text-slate-800 dark:text-slate-100"
                }`}
              >
                {task.title}
              </p>

              {/* Difficulty badge + points */}
              <div className="flex items-center gap-2 mt-1.5">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${diff.bg} ${diff.color}`}
                >
                  {diff.label}
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  +{getPoints(task.difficulty)} pts
                </span>
                {/* Expand toggle if description */}
                {task.description && (
                  <button
                    onClick={() => setExpanded((v) => !v)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  >
                    {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  </button>
                )}
              </div>

              {/* Description */}
              {expanded && task.description && (
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed animate-fade-in">
                  {task.description}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={handleEdit}
                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
                aria-label="Edit task"
              >
                <Pencil size={13} />
              </button>
              <button
                onClick={handleDelete}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                aria-label="Delete task"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Completion celebration bar */}
      {task.completed && (
        <div className={`h-0.5 ${diff.bar} rounded-b-2xl opacity-60`} />
      )}
    </div>
  );
}
