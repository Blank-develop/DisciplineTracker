import React from "react";
import { Trophy, CheckCircle2, Target } from "lucide-react";
import { useApp } from "../context/AppContext";
import { getRank, getNextRank, rankProgress } from "../utils/helpers";

export default function DailyScore({ tasks: propTasks, points: propPoints, completed: propCompleted }) {
  const { todayTasks, todayPoints, todayCompleted, totalPoints, streak } = useApp();
  const displayTasks = propTasks ?? todayTasks;
  const displayPoints = propPoints ?? todayPoints;
  const displayCompleted = propCompleted ?? todayCompleted;
  const totalCount = displayTasks.length;
  const completionPct = totalCount > 0 ? Math.round((displayCompleted / totalCount) * 100) : 0;
  const rank = getRank(totalPoints);
  const nextRank = getNextRank(totalPoints);
  const progress = rankProgress(totalPoints);

  return (
    <div className="space-y-3 mb-6">
      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-3">
        {/* Today's points */}
        <div className="bg-indigo-600 rounded-2xl p-4 text-white">
          <Trophy size={16} className="mb-2 opacity-80" />
          <div className="text-2xl font-bold">{displayPoints}</div>
          <div className="text-xs opacity-70 mt-0.5">pts today</div>
        </div>

        {/* Tasks done */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
          <CheckCircle2 size={16} className="mb-2 text-emerald-500" />
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {displayCompleted}<span className="text-sm text-slate-400 font-normal">/{totalCount}</span>
          </div>
          <div className="text-xs text-slate-400 mt-0.5">done</div>
        </div>

        {/* Streak */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
          <span className="text-base leading-none">🔥</span>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{streak}</div>
          <div className="text-xs text-slate-400 mt-0.5">day streak</div>
        </div>
      </div>

      {/* Daily completion progress */}
      {totalCount > 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Target size={12} /> Daily completion
            </span>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{completionPct}%</span>
          </div>
          <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-slate-400">
            {displayCompleted === totalCount && totalCount > 0
              ? "🎉 All tasks done! Amazing work!"
              : `${totalCount - displayCompleted} task${totalCount - displayCompleted !== 1 ? "s" : ""} remaining`}
          </div>
        </div>
      )}

      {/* Rank progress */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-sm font-semibold ${rank.color}`}>
            {rank.icon} {rank.label}
          </span>
          <span className="text-xs text-slate-400 font-medium">{totalPoints} pts total</span>
        </div>
        <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        {nextRank ? (
          <div className="mt-1.5 text-xs text-slate-400">
            {nextRank.min - totalPoints} pts to <span className={nextRank.color}>{nextRank.icon} {nextRank.label}</span>
          </div>
        ) : (
          <div className="mt-1.5 text-xs text-yellow-500 font-medium">✨ Max rank achieved!</div>
        )}
      </div>
    </div>
  );
}
