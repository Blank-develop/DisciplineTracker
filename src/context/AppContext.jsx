import React, { createContext, useContext, useReducer, useEffect, useCallback } from "react";
import { LS_KEY } from "../utils/constants";
import { todayStr, uid, getPoints, calcStreak } from "../utils/helpers";

// ─── Initial state ────────────────────────────────────────────────────────────
const initialState = {
  tasks: [],          // all tasks (today + historical)
  history: [],        // [{ date, points, completedCount, totalCount }]
  totalPoints: 0,     // lifetime accumulated points
  darkMode: false,
};

// ─── Reducer ──────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case "LOAD":
      return { ...state, ...action.payload };

    case "ADD_TASK": {
      const task = {
        id: uid(),
        title: action.payload.title.trim(),
        description: action.payload.description?.trim() ?? "",
        difficulty: action.payload.difficulty,
        completed: false,
        date: action.payload.date ?? todayStr(),
        createdAt: Date.now(),
      };
      return { ...state, tasks: [task, ...state.tasks] };
    }

    case "EDIT_TASK": {
      const tasks = state.tasks.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload.updates } : t
      );
      return { ...state, tasks };
    }

    case "DELETE_TASK": {
      const task = state.tasks.find((t) => t.id === action.payload.id);
      let totalPoints = state.totalPoints;
      // Subtract points if the task was completed (undo the earned points)
      if (task?.completed) totalPoints -= getPoints(task.difficulty);
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload.id),
        totalPoints: Math.max(0, totalPoints),
      };
    }

    case "TOGGLE_TASK": {
      const task = state.tasks.find((t) => t.id === action.payload.id);
      if (!task) return state;

      const nowCompleted = !task.completed;
      const pointsDelta = getPoints(task.difficulty) * (nowCompleted ? 1 : -1);

      const tasks = state.tasks.map((t) =>
        t.id === action.payload.id
          ? { ...t, completed: nowCompleted, completedAt: nowCompleted ? Date.now() : null }
          : t
      );

      return {
        ...state,
        tasks,
        totalPoints: Math.max(0, state.totalPoints + pointsDelta),
      };
    }

    case "TOGGLE_DARK":
      return { ...state, darkMode: !state.darkMode };

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) dispatch({ type: "LOAD", payload: JSON.parse(raw) });
    } catch (e) {
      console.error("Failed to load state", e);
    }
  }, []);

  // Persist to localStorage on every state change
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Failed to save state", e);
    }
  }, [state]);

  // Apply dark mode class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.darkMode);
  }, [state.darkMode]);

  // ─── Derived helpers ────────────────────────────────────────────────────
  const todayTasks = state.tasks.filter((t) => t.date === todayStr());
  const todayPoints = todayTasks
    .filter((t) => t.completed)
    .reduce((acc, t) => acc + getPoints(t.difficulty), 0);
  const todayCompleted = todayTasks.filter((t) => t.completed).length;

  // Build history from all tasks grouped by date
  const historyMap = {};
  state.tasks.forEach((t) => {
    if (!historyMap[t.date]) historyMap[t.date] = { date: t.date, points: 0, completedCount: 0, totalCount: 0 };
    historyMap[t.date].totalCount++;
    if (t.completed) {
      historyMap[t.date].points += getPoints(t.difficulty);
      historyMap[t.date].completedCount++;
    }
  });
  const history = Object.values(historyMap).sort((a, b) => (a.date > b.date ? -1 : 1));
  const streak = calcStreak(history);

  // ─── Action creators ────────────────────────────────────────────────────
  const addTask = useCallback((data) => dispatch({ type: "ADD_TASK", payload: data }), []);
  const editTask = useCallback((id, updates) => dispatch({ type: "EDIT_TASK", payload: { id, updates } }), []);
  const deleteTask = useCallback((id) => dispatch({ type: "DELETE_TASK", payload: { id } }), []);
  const toggleTask = useCallback((id) => dispatch({ type: "TOGGLE_TASK", payload: { id } }), []);
  const toggleDark = useCallback(() => dispatch({ type: "TOGGLE_DARK" }), []);

  return (
    <AppContext.Provider
      value={{
        ...state,
        todayTasks,
        todayPoints,
        todayCompleted,
        history,
        streak,
        addTask,
        editTask,
        deleteTask,
        toggleTask,
        toggleDark,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
