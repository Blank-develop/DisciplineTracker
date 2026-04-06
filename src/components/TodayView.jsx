import React, { useState } from "react";
import { Plus, ClipboardList } from "lucide-react";
import { useApp } from "../context/AppContext";
import DailyScore from "./DailyScore";
import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";
import { DIFFICULTIES } from "../utils/constants";

export default function TodayView() {
  const { todayTasks } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("all"); // all | pending | completed

  const filtered = todayTasks.filter((t) => {
    if (filter === "pending") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const openAdd = () => { setEditingTask(null); setModalOpen(true); };
  const openEdit = (task) => { setEditingTask(task); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingTask(null); };

  // Group tasks by completion for visual separation
  const pending = filtered.filter((t) => !t.completed);
  const completed = filtered.filter((t) => t.completed);

  return (
    <>
      <div className="space-y-2">
        <DailyScore />

        {/* Filter + Add */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            {["all", "pending", "completed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all ${
                  filter === f
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={openAdd}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors shadow-sm"
          >
            <Plus size={14} strokeWidth={2.5} />
            Add Task
          </button>
        </div>

        {/* Task list */}
        {filtered.length === 0 ? (
          <EmptyState filter={filter} onAdd={openAdd} />
        ) : (
          <div className="space-y-2">
            {/* Pending tasks */}
            {pending.length > 0 && (
              <div className="space-y-2">
                {pending.map((task) => (
                  <div key={task.id} className="animate-slide-up">
                    <TaskCard task={task} onEdit={openEdit} />
                  </div>
                ))}
              </div>
            )}

            {/* Divider between pending and completed */}
            {pending.length > 0 && completed.length > 0 && (
              <div className="flex items-center gap-2 py-1">
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                <span className="text-xs text-slate-400">completed</span>
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
              </div>
            )}

            {/* Completed tasks */}
            {completed.length > 0 && (
              <div className="space-y-2">
                {completed.map((task) => (
                  <div key={task.id} className="animate-slide-up">
                    <TaskCard task={task} onEdit={openEdit} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {modalOpen && <TaskModal task={editingTask} onClose={closeModal} />}
    </>
  );
}

function EmptyState({ filter, onAdd }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
        <ClipboardList size={24} className="text-slate-400" />
      </div>
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
        {filter === "completed" ? "No completed tasks yet" : "No tasks for today"}
      </p>
      <p className="text-xs text-slate-400 mt-1">
        {filter === "all" || filter === "pending"
          ? "Add your first task and start earning points!"
          : "Complete some tasks to see them here."}
      </p>
      {(filter === "all" || filter === "pending") && (
        <button
          onClick={onAdd}
          className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
        >
          + Add Task
        </button>
      )}
    </div>
  );
}
