import React, { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Header from "./components/Header";
import TodayView from "./components/TodayView";
import HistoryView from "./components/HistoryView";
import StatsView from "./components/StatsView";

function AppShell() {
  const [activeTab, setActiveTab] = useState("today");

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="max-w-2xl mx-auto px-4 py-6">
        {activeTab === "today" && <TodayView />}
        {activeTab === "history" && <HistoryView />}
        {activeTab === "stats" && <StatsView />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
