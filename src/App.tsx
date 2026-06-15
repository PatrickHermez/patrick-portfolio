import React, { useState, useEffect } from "react";
import { ResumeSection } from "./components/ResumeSection";
import { TerminalSimulator } from "./components/TerminalSimulator";
import { BenchmarkSuite } from "./components/BenchmarkSuite";
import { ArchitectureLab } from "./components/ArchitectureLab";
import { Cpu, Terminal, Sparkles, Award, Shield, Layout, Settings, Activity } from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<"profile" | "designer" | "benchmark" | "terminal">("profile");
  const [uptime, setUptime] = useState("02:37:32");
  const [ping, setPing] = useState(12);

  // Simulated live connection checks to simulate a real bare-metal cluster
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setUptime(now.toTimeString().split(" ")[0]);
      setPing(Math.round(8 + Math.random() * 6));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-300">
      
      {/* Top Professional Header Navigation */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-950 border border-cyan-850 flex items-center justify-center text-cyan-400">
              <Cpu className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-sans font-bold text-sm tracking-tight text-slate-100">Hermez Full-Stack Suite</span>
                <span className="font-mono text-[9px] bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 px-1.5 py-0.5 rounded">v3.5L</span>
              </div>
              <p className="font-mono text-[10px] text-slate-500">KVM bare-metal monitoring & developer console</p>
            </div>
          </div>

          {/* Telemetry logs on headers - clean, visual and informative */}
          <div className="hidden md:flex items-center gap-6 font-mono text-[10px] text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Express Gateway Proxy: <span className="text-emerald-450 font-bold">ONLINE</span></span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>Ping: <span className="text-cyan-400 font-bold">{ping}ms</span></span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>Host Time: <span className="text-slate-200 font-bold">{uptime} UTC</span></span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Body container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Navigation Core Tab-Rail */}
        <div className="bg-slate-900/45 p-1 rounded-2xl border border-slate-900 grid grid-cols-2 md:grid-cols-4 gap-1.5">
          <button
            onClick={() => setCurrentTab("profile")}
            className={`py-3 px-4 rounded-xl font-mono text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              currentTab === "profile"
                ? "bg-slate-900 text-cyan-400 border border-slate-800 shadow-md shadow-slate-950/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            Patrick's CV
          </button>

          <button
            onClick={() => setCurrentTab("designer")}
            className={`py-3 px-4 rounded-xl font-mono text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              currentTab === "designer"
                ? "bg-slate-900 text-cyan-400 border border-slate-800 shadow-md shadow-slate-950/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Layout className="w-4 h-4 shrink-0" />
            Topology Board
          </button>

          <button
            onClick={() => setCurrentTab("benchmark")}
            className={`py-3 px-4 rounded-xl font-mono text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              currentTab === "benchmark"
                ? "bg-slate-900 text-cyan-400 border border-slate-800 shadow-md shadow-slate-950/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Activity className="w-4 h-4 shrink-0" />
            Performance Suite
          </button>

          <button
            onClick={() => setCurrentTab("terminal")}
            className={`py-3 px-4 rounded-xl font-mono text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              currentTab === "terminal"
                ? "bg-slate-900 text-cyan-400 border border-slate-800 shadow-md shadow-slate-950/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Terminal className="w-4 h-4 shrink-0" />
            Shell Terminal
          </button>
        </div>

        {/* Selected Module Workspace */}
        <div className="transition-all duration-300">
          {currentTab === "profile" && <ResumeSection />}
          {currentTab === "designer" && <ArchitectureLab />}
          {currentTab === "benchmark" && <BenchmarkSuite />}
          {currentTab === "terminal" && <TerminalSimulator />}
        </div>
      </main>

      {/* Footer credits - clean and formal */}
      <footer className="border-t border-slate-950 bg-slate-960 text-center py-6 font-mono text-[10px] text-slate-600 mt-auto select-none">
        <p>&copy; {new Date().getFullYear()} Patrick Hermez Developer Suite &bull; Engineered securely with full-stack performance-first architectures</p>
      </footer>
    </div>
  );
}
