import { DIFFICULTIES, RANKS } from "./constants";
import { format, isToday, isYesterday, parseISO, differenceInCalendarDays } from "date-fns";

/** Return today's date string as YYYY-MM-DD */
export const todayStr = () => format(new Date(), "yyyy-MM-dd");

/** Format a date string for display */
export const formatDate = (dateStr) => {
  const d = parseISO(dateStr);
  if (isToday(d)) return "Today";
  if (isYesterday(d)) return "Yesterday";
  return format(d, "EEE, MMM d");
};

/** Return points for a given difficulty key */
export const getPoints = (difficulty) => DIFFICULTIES[difficulty]?.points ?? 0;

/** Sum points from an array of completed tasks */
export const sumPoints = (tasks) =>
  tasks.filter((t) => t.completed).reduce((acc, t) => acc + getPoints(t.difficulty), 0);

/** Get the user's current rank object based on total lifetime points */
export const getRank = (totalPoints) => {
  let rank = RANKS[0];
  for (const r of RANKS) {
    if (totalPoints >= r.min) rank = r;
  }
  return rank;
};

/** Get the next rank (or null if at max) */
export const getNextRank = (totalPoints) => {
  for (let i = 0; i < RANKS.length; i++) {
    if (totalPoints < RANKS[i].min) return RANKS[i];
  }
  return null;
};

/** Calculate the progress percentage toward the next rank */
export const rankProgress = (totalPoints) => {
  const current = getRank(totalPoints);
  const next = getNextRank(totalPoints);
  if (!next) return 100;
  const range = next.min - current.min;
  const earned = totalPoints - current.min;
  return Math.min(100, Math.floor((earned / range) * 100));
};

/** Calculate the current streak from history records */
export const calcStreak = (history) => {
  if (!history || history.length === 0) return 0;
  const sorted = [...history]
    .filter((h) => h.completedCount > 0)
    .sort((a, b) => (a.date > b.date ? -1 : 1));

  if (sorted.length === 0) return 0;

  // Check if today or yesterday has activity (streak still alive)
  const mostRecent = parseISO(sorted[0].date);
  const daysDiff = differenceInCalendarDays(new Date(), mostRecent);
  if (daysDiff > 1) return 0; // streak broken

  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = parseISO(sorted[i - 1].date);
    const curr = parseISO(sorted[i].date);
    if (differenceInCalendarDays(prev, curr) === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
};

/** Generate a unique ID */
export const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
