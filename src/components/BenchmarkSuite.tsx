import React, { useState } from "react";
import { ResponsiveContainer, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { Cpu, Zap, Activity, Check } from "lucide-react";

export function BenchmarkSuite() {
  const [payloadSize, setPayloadSize] = useState<"small" | "medium" | "large">("small");
  const [infraScale, setInfraScale] = useState<"1cpu" | "4cpu">("4cpu");
  const [dbLatency, setDbLatency] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  // Benchmarking algorithm equation
  const generateBenchmarkData = () => {
    // base scaling factors
    const sizeDivider = payloadSize === "small" ? 1 : payloadSize === "medium" ? 2.5 : 8;
    const cpuMultiplier = infraScale === "4cpu" ? 3.4 : 1.0;
    const dbPenalty = dbLatency ? 15 : 0; // ms penalty

    const points = [10, 50, 100, 200, 500, 1000];
    return points.map((concurrency) => {
      // Fastify throughput
      const fastifyBaseRps = 48000 / sizeDivider;
      const FastifyRPS = Math.round(
        (fastifyBaseRps * (1 - Math.exp(-concurrency / 120)) * cpuMultiplier) / (1 + dbPenalty / 10)
      );

      // Express throughput (Express v4 usually lower)
      const expressBaseRps = 18000 / sizeDivider;
      const ExpressRPS = Math.round(
        (expressBaseRps * (1 - Math.exp(-concurrency / 180)) * cpuMultiplier * 0.72) / (1 + dbPenalty / 10)
      );

      // Latencies (ms)
      const FastifyLatency = Math.round((concurrency / (FastifyRPS / 1000)) + dbPenalty + 1);
      const ExpressLatency = Math.round((concurrency / (ExpressRPS / 1000)) + dbPenalty + 3);

      return {
        concurrency,
        FastifyRPS,
        ExpressRPS,
        FastifyLatency,
        ExpressLatency,
      };
    });
  };

  const handleRunSuite = () => {
    setIsRunning(true);
    setProgress(15);
    const interval = setInterval(() => {
      setProgress((v) => {
        if (v >= 100) {
          clearInterval(interval);
          setIsRunning(false);
          return 100;
        }
        return v + 25;
      });
    }, 250);
  };

  const currentData = generateBenchmarkData();

  return (
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-6 backdrop-blur-md">
      <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          <h4 className="font-sans font-bold text-slate-100 text-sm">Fastify vs Express Benchmark Suite</h4>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-800/60">
          <Cpu className="w-3 h-3 text-cyan-400 animate-spin" />
          <span>Simulated Concurrency Playground</span>
        </div>
      </div>

      <p className="text-slate-400 text-xs">
        Patrick is highly proficient in optimizing server performance, especially comparing Node.js web frameworks like Express and Fastify. Configure infrastructure threads and payload dimensions to inspect real-time performance estimates:
      </p>

      {/* Control sliders / variables */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-mono text-xs">
        <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/60 space-y-2">
          <span className="text-slate-500 text-[10px] uppercase">Payload Dimension</span>
          <div className="flex flex-col gap-1.5 pt-1">
            {["small", "medium", "large"].map((size) => (
              <button
                key={size}
                onClick={() => setPayloadSize(size as any)}
                className={`py-1 rounded text-center transition-all ${
                  payloadSize === size
                    ? "bg-cyan-550/25 text-cyan-400 border border-cyan-500/20"
                    : "bg-slate-900 text-slate-400 hover:text-slate-200"
                }`}
              >
                {size === "small" ? "Small (1KB JSON)" : size === "medium" ? "Medium (50KB)" : "Large (2MB)"}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/60 space-y-2">
          <span className="text-slate-500 text-[10px] uppercase">vCPU Core Clusters</span>
          <div className="flex flex-col gap-1.5 pt-1">
            {["1cpu", "4cpu"].map((cpu) => (
              <button
                key={cpu}
                onClick={() => setInfraScale(cpu as any)}
                className={`py-1 rounded text-center transition-all ${
                  infraScale === cpu
                    ? "bg-cyan-550/25 text-cyan-400 border border-cyan-500/20"
                    : "bg-slate-900 text-slate-400 hover:text-slate-200"
                }`}
              >
                {cpu === "1cpu" ? "1x Local vCPU core" : "4x Cluster vCPUs"}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/60 space-y-2">
          <span className="text-slate-500 text-[10px] uppercase">System Latency Injection</span>
          <div className="flex flex-col gap-1.5 pt-1">
            <button
              onClick={() => setDbLatency(!dbLatency)}
              className={`py-2 rounded text-center border transition-all ${
                dbLatency
                  ? "bg-rose-950/20 text-rose-450 border-rose-900/30"
                  : "bg-emerald-950/20 text-emerald-405 border-emerald-900/10"
              }`}
            >
              {dbLatency ? "Postgres Simulated Query Overhead (15ms)" : "Pure HTTP routing router speed"}
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <button
            onClick={handleRunSuite}
            disabled={isRunning}
            className={`w-full py-3 h-12 rounded-xl text-center font-sans font-bold flex items-center justify-center gap-1.5 transition-all text-xs border ${
              isRunning
                ? "bg-slate-800 border-slate-700 text-slate-500"
                : "bg-cyan-600 border-cyan-500 text-slate-950 cursor-pointer hover:shadow-cyan-950/35 hover:scale-[1.01]"
            }`}
          >
            <Zap className={`w-4 h-4 ${isRunning ? "animate-bounce" : "fill-current"}`} />
            {isRunning ? `COMPILING... ${progress}%` : "LAUNCH BENCHMARK"}
          </button>

          <div className="bg-slate-950/40 p-2.5 rounded-lg border border-slate-800/60 text-center text-[10px] text-slate-400">
            Current system model: <span className="text-cyan-400 font-mono">Fastify Schema-Compiler</span>
          </div>
        </div>
      </div>

      {isRunning ? (
        <div className="h-64 flex flex-col items-center justify-center space-y-3 bg-slate-950/40 rounded-xl border border-slate-800/60">
          <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="font-mono text-xs text-slate-400">Simulating concurrent socket handshake queues...</span>
          <div className="w-48 bg-slate-800 h-1 rounded-full overflow-hidden">
            <div className="bg-cyan-550 h-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-1">
          {/* Chart 1: RPS Chart */}
          <div className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl space-y-2">
            <h5 className="font-mono text-[11px] font-semibold text-slate-300 flex items-center gap-1.5 uppercase">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              RPS (Throughput VS Concurrency)
            </h5>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={currentData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="concurrency" stroke="#64748b" tick={{ fontSize: 9 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 9 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#020617", borderColor: "#1e293b", fontSize: 10 }} 
                    labelFormatter={(label) => `Sockets: ${label}`}
                  />
                  <Legend wrapperStyle={{ fontSize: 9 }} />
                  <Line name="Fastify throughput" type="monotone" dataKey="FastifyRPS" stroke="#10b981" strokeWidth={2.5} activeDot={{ r: 6 }} />
                  <Line name="Express throughput" type="monotone" dataKey="ExpressRPS" stroke="#06b6d4" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Latency Chart */}
          <div className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl space-y-2">
            <h5 className="font-mono text-[11px] font-semibold text-slate-300 flex items-center gap-1.5 uppercase">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              Latency Response Curves (ms)
            </h5>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorFastify" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpress" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="concurrency" stroke="#64748b" tick={{ fontSize: 9 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 9 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#020617", borderColor: "#1e293b", fontSize: 10 }}
                    labelFormatter={(label) => `Sockets: ${label}`}
                  />
                  <Legend wrapperStyle={{ fontSize: 9 }} />
                  <Area name="Fastify Latency (ms)" type="monotone" dataKey="FastifyLatency" stroke="#10b981" fillOpacity={1} fill="url(#colorFastify)" strokeWidth={2} />
                  <Area name="Express Latency (ms)" type="monotone" dataKey="ExpressLatency" stroke="#06b6d4" fillOpacity={1} fill="url(#colorExpress)" strokeWidth={1.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
