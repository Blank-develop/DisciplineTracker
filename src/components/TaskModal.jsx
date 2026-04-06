import React, { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { DIFFICULTIES } from "../utils/constants";
import { todayStr } from "../utils/helpers";

const DIFF_KEYS = Object.keys(DIFFICULTIES);

const defaultForm = {
  title: "",
  description: "",
  difficulty: "medium",
  date: todayStr(),
};

export default function TaskModal({ task, onClose, defaultDate }) {
  const { addTask, editTask } = useApp();
  const isEdit = Boolean(task);
  const titleRef = useRef(null);

  const [form, setForm] = useState(
    isEdit
      ? { title: task.title, description: task.description, difficulty: task.difficulty, date: task.date }
      : { ...defaultForm, date: defaultDate ?? todayStr() }
  );
  const [error, setError] = useState("");

  // Focus title on open
  useEffect(() => {
    setTimeout(() => titleRef.current?.focus(), 50);
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleChange = (field) => (e) => {
    setError("");
    setForm((f) => ({ ...f, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Task title is required.");
      return;
    }
    if (isEdit) {
      editTask(task.id, form);
    } else {
      addTask(form);
    }
    onClose();
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Modal */}
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl animate-slide-up border border-slate-200 dark:border-slate-700">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {isEdit ? "Edit Task" : "New Task"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              Task title <span className="text-red-400">*</span>
            </label>
            <input
              ref={titleRef}
              type="text"
              value={form.title}
              onChange={handleChange("title")}
              placeholder="e.g. Go for a 30-min run"
              maxLength={120}
              className={`w-full px-3 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border transition-colors outline-none focus:ring-2 focus:ring-indigo-500/50 text-slate-900 dark:text-white placeholder-slate-400 ${
                error ? "border-red-400" : "border-slate-200 dark:border-slate-700"
              }`}
            />
            {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              Description <span className="text-slate-400">(optional)</span>
            </label>
            <textarea
              value={form.description}
              onChange={handleChange("description")}
              placeholder="Add details..."
              rows={2}
              maxLength={400}
              className="w-full px-3 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors outline-none focus:ring-2 focus:ring-indigo-500/50 text-slate-900 dark:text-white placeholder-slate-400 resize-none"
            />
          </div>

          {/* Difficulty selector */}
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
              Difficulty
            </label>
            <div className="grid grid-cols-5 gap-1.5">
              {DIFF_KEYS.map((key) => {
                const d = DIFFICULTIES[key];
                const selected = form.difficulty === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, difficulty: key }))}
                    className={`flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl text-xs font-medium border-2 transition-all ${
                      selected
                        ? `${d.bg} ${d.color} ${d.border} scale-105`
                        : "border-transparent bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                    }`}
                  >
                    <span className="font-bold text-sm">+{d.points}</span>
                    <span className="leading-tight text-center" style={{ fontSize: "10px" }}>
                      {d.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              Date
            </label>
            <input
              type="date"
              value={form.date}
              onChange={handleChange("date")}
              className="w-full px-3 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors outline-none focus:ring-2 focus:ring-indigo-500/50 text-slate-900 dark:text-white"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm"
            >
              {isEdit ? "Save Changes" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
