// ─── Difficulty configuration ────────────────────────────────────────────────
export const DIFFICULTIES = {
  "very-easy": {
    label: "Very Easy",
    points: 1,
    color: "text-green-500",
    bg: "bg-green-500/10",
    border: "border-green-500/30",
    badge: "bg-green-500",
    bar: "bg-green-500",
    hex: "#22c55e",
  },
  easy: {
    label: "Easy",
    points: 2,
    color: "text-lime-500",
    bg: "bg-lime-500/10",
    border: "border-lime-500/30",
    badge: "bg-lime-500",
    bar: "bg-lime-500",
    hex: "#84cc16",
  },
  medium: {
    label: "Medium",
    points: 5,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/30",
    badge: "bg-yellow-500",
    bar: "bg-yellow-500",
    hex: "#eab308",
  },
  hard: {
    label: "Hard",
    points: 10,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    badge: "bg-orange-500",
    bar: "bg-orange-500",
    hex: "#f97316",
  },
  "very-hard": {
    label: "Very Hard",
    points: 20,
    color: "text-red-500",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    badge: "bg-red-500",
    bar: "bg-red-500",
    hex: "#ef4444",
  },
};

// ─── Rank / Level thresholds ──────────────────────────────────────────────────
export const RANKS = [
  { label: "Novice",      min: 0,    icon: "🌱", color: "text-slate-400" },
  { label: "Apprentice",  min: 50,   icon: "⚡", color: "text-blue-400" },
  { label: "Adept",       min: 150,  icon: "🔥", color: "text-orange-400" },
  { label: "Expert",      min: 350,  icon: "💎", color: "text-purple-400" },
  { label: "Master",      min: 700,  icon: "👑", color: "text-yellow-400" },
  { label: "Grandmaster", min: 1500, icon: "🌟", color: "text-pink-400" },
];

// ─── Local Storage key ────────────────────────────────────────────────────────
export const LS_KEY = "discipline_tracker_v1";
