import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useApp } from "../context/AppContext";
import { DIFFICULTIES, RANKS } from "../utils/constants";
import { getRank, getNextRank, rankProgress, calcStreak } from "../utils/helpers";
import { format, parseISO, subDays } from "date-fns";

export default function StatsView() {
  const { tasks, totalPoints, history, streak } = useApp();

  const rank = getRank(totalPoints);
  const nextRank = getNextRank(totalPoints);
  const progress = rankProgress(totalPoints);

  // Build last-7-days chart data
  const chartData = Array.from({ length: 7 }, (_, i) => {
    const date = format(subDays(new Date(), 6 - i), "yyyy-MM-dd");
    const record = history.find((h) => h.date === date);
    return {
      day: format(parseISO(date), "EEE"),
      points: record?.points ?? 0,
      completed: record?.completedCount ?? 0,
    };
  });

  // Difficulty breakdown of ALL completed tasks
  const diffBreakdown = Object.entries(DIFFICULTIES).map(([key, cfg]) => {
    const count = tasks.filter((t) => t.completed && t.difficulty === key).length;
    const pts = count * cfg.points;
    return { key, label: cfg.label, count, pts, hex: cfg.hex };
  });

  const totalCompleted = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;
  const bestStreak = streak; // Could store all-time best in context — using current for now

  // All-time best day
  const bestDay = history.reduce(
    (best, h) => (h.points > (best?.points ?? 0) ? h : best),
    null
  );

  return (
    <div className="space-y-4">
      {/* Overview cards */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Lifetime Points" value={totalPoints} sub="total earned" icon="⚡" accent="indigo" />
        <StatCard label="Best Streak" value={`${streak}d`} sub="consecutive days" icon="🔥" accent="orange" />
        <StatCard label="Tasks Completed" value={totalCompleted} sub={`of ${totalTasks} total`} icon="✅" accent="emerald" />
        <StatCard
          label="Best Day"
          value={bestDay ? `+${bestDay.points}` : "—"}
          sub={bestDay ? format(parseISO(bestDay.date), "MMM d") : "no data yet"}
          icon="🏆"
          accent="yellow"
        />
      </div>

      {/* Rank card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Current Rank</h3>
          <span className="text-xs text-slate-400">{totalPoints} pts</span>
        </div>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl">{rank.icon}</span>
          <div>
            <div className={`text-lg font-bold ${rank.color}`}>{rank.label}</div>
            {nextRank ? (
              <div className="text-xs text-slate-400">
                {nextRank.min - totalPoints} pts to {nextRank.icon} {nextRank.label}
              </div>
            ) : (
              <div className="text-xs text-yellow-500">Maximum rank!</div>
            )}
          </div>
        </div>
        <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* All ranks */}
        <div className="mt-4 space-y-1">
          {RANKS.map((r) => (
            <div
              key={r.label}
              className={`flex items-center justify-between text-xs py-1.5 px-2 rounded-lg ${
                rank.label === r.label
                  ? "bg-slate-100 dark:bg-slate-700"
                  : "opacity-50"
              }`}
            >
              <span className={`font-medium ${r.color}`}>{r.icon} {r.label}</span>
              <span className="text-slate-400">{r.min} pts</span>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly chart */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
          Last 7 Days — Points
        </h3>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={chartData} barSize={28}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#94a3b8" }}
            />
            <YAxis hide />
            <Tooltip
              cursor={{ fill: "rgba(99,102,241,0.08)" }}
              contentStyle={{
                background: "#1e293b",
                border: "none",
                borderRadius: "10px",
                fontSize: "12px",
                color: "#f8fafc",
              }}
              formatter={(value) => [`${value} pts`, "Points"]}
            />
            <Bar dataKey="points" radius={[6, 6, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.points > 0 ? "#6366f1" : "#e2e8f0"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Difficulty breakdown */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
          Tasks by Difficulty
        </h3>
        <div className="space-y-3">
          {diffBreakdown.map(({ key, label, count, pts, hex }) => (
            <div key={key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>
                <span className="text-xs text-slate-400">{count} tasks · {pts} pts</span>
              </div>
              <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: totalCompleted > 0 ? `${(count / totalCompleted) * 100}%` : "0%",
                    backgroundColor: hex,
                  }}
                />
              </div>
            </div>
          ))}
          {totalCompleted === 0 && (
            <p className="text-xs text-slate-400 text-center py-2">Complete tasks to see breakdown</p>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, icon, accent }) {
  const accents = {
    indigo: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    orange: "bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400",
    emerald: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    yellow: "bg-yellow-50 dark:bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-base mb-3 ${accents[accent]}`}>
        {icon}
      </div>
      <div className="text-xl font-bold text-slate-900 dark:text-white">{value}</div>
      <div className="text-xs text-slate-400 mt-0.5">{label}</div>
      <div className="text-xs text-slate-300 dark:text-slate-600 mt-0.5">{sub}</div>
    </div>
  );
}
