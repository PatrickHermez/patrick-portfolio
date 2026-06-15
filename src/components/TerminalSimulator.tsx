import React, { useState, useRef, useEffect } from "react";
import { Terminal, Shield, Play, HelpCircle, HardDrive, RefreshCw } from "lucide-react";

interface LogLine {
  text: string;
  type: "input" | "output" | "error" | "success";
}

export function TerminalSimulator() {
  const [history, setHistory] = useState<LogLine[]>([
    { text: "ssh admin@kvm-vps.patrickhermez.dev -p 2201", type: "input" },
    { text: "Connection securely established utilizing TLS v1.3 handshake.", type: "success" },
    { text: "OS: Ubuntu 24.04 LTS (Kernel: 6.8.0-generic-x86_64)", type: "output" },
    { text: "System load: 0.12, 0.08, 0.02 | Memory: 32% (2.5GB / 8GB) | Port: 3000 online", type: "output" },
    { text: "Type 'help' or press shortcuts below to execute commands on Patrick's virtual stack.", type: "output" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (command: string) => {
    const cmd = command.trim();
    if (!cmd) return;

    const newHistory = [...history, { text: `patrick@kvm-vps:~$ ${cmd}`, type: "input" as const }];

    setTimeout(() => {
      const lowerCmd = cmd.toLowerCase();
      let responseText = "";
      let responseType: "output" | "success" | "error" = "output";

      if (lowerCmd === "help") {
        responseText = `Available Commands:
  vps-status               Analyze KVM VPS status & available vCPU counts
  systemctl status api     Show node-gateway daemon service parameters
  nginx -t                 Audit local virtual host proxy-pass buffer definitions
  docker-compose ps        Verify Postgres, caching Redis, and core app service states
  grep-errors              Diagnostic check of /var/log/syslog pipelines
  clear                    Wipe previous terminal records`;
      } 
      else if (lowerCmd.includes("vps-status") || lowerCmd.includes("stats")) {
        responseText = `Hostinger KVM Core Status:
  [vCPU cores]   4x Virtual Processors (Allocated 100%)
  [RAM status]    8.00 GB (Buffered: 1.2GB, Unused: 5.5GB)
  [Networking]    Bandwidth throughput: 450Mbps (peak) | 100% SLA uptime
  [Proxy Rule]    Nginx port 443 proxy-passing to internal port 3000`;
        responseType = "success";
      } 
      else if (lowerCmd.includes("systemctl status")) {
        responseText = `● node-gateway.service - High-Throughput Node.js Gateway Daemon
     Loaded: loaded (/etc/systemd/system/node-gateway.service; enabled; vendor preset: enabled)
     Active: active (running) since Mon 2026-06-15 01:14:02 UTC
   Main PID: 21950 (tsx)
      Tasks: 4 (limit: 9385)
     CGroup: /system.slice/node-gateway.service
             └─21950 tsx /var/www/gateway/server.ts
     
  [syslog]: Hook mounted securely.
  [syslog]: Router instantiated with cluster-threading module.`;
        responseType = "success";
      } 
      else if (lowerCmd.includes("nginx -t") || lowerCmd === "nginx") {
        responseText = `nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
[Proxy Audit]: SSL configured with standard Certbot Let's Encrypt keys on TLSv1.2/1.3 only.`;
        responseType = "success";
      } 
      else if (lowerCmd.includes("docker-compose") || lowerCmd.includes("docker")) {
        responseText = `    Name                 Command               State                Ports              
---------------------------------------------------------------------------------------
kvm-node-app     tsx server.ts                 Up      127.0.0.1:3000->3000/tcp        
kvm-db-postgres  docker-entrypoint.sh postgres Up      127.0.0.1:5432->5432/tcp        
kvm-cache-redis  docker-entrypoint.sh redis    Up      127.0.0.1:6379->6379/tcp        `;
        responseType = "output";
      } 
      else if (lowerCmd.includes("grep")) {
        responseText = `Searching /var/log/syslog for high priority records:
  - 2026-06-15 02:10:14 node-gateway[21950]: Express listener initialized.
  - 2026-06-15 02:10:15 nginx[2101]: reload triggered by admin config modification - OK.
  - No active SIGSEGV faults detected in kernel runtime logs.`;
        responseType = "success";
      } 
      else if (lowerCmd === "clear") {
        setHistory([]);
        return;
      } 
      else {
        responseText = `Command not recognized: '${cmd}'. Available simulators: 'vps-status', 'systemctl status api', 'nginx -t', 'docker-compose ps', 'grep-errors'.\nOr type 'help' for the complete checklist.`;
        responseType = "error";
      }

      setHistory((prev) => [...prev, { text: responseText, type: responseType }]);
    }, 400);

    setInputValue("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(inputValue);
    }
  };

  const shortcuts = [
    { label: "VPS Metrics", cmd: "vps-status" },
    { label: "systemd Status", cmd: "systemctl status api" },
    { label: "Nginx Syntax", cmd: "nginx -t" },
    { label: "Docker Config", cmd: "docker-compose ps" },
    { label: "Scan Shell Logs", cmd: "grep-errors" }
  ];

  return (
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 sm:p-6 space-y-4 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2.5 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-emerald-400" />
          <h4 className="font-sans font-bold text-slate-100 text-sm">Interactive KVM/VPS Console</h4>
        </div>
        
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-800/60">
          <Shield className="w-3 h-3 text-emerald-400" />
          <span>SSL SSH Tunnelling (Port: 2201)</span>
        </div>
      </div>

      <p className="text-slate-400 text-xs">
        Patrick is an expert in bare-metal deployments and Hostinger KVM virtualization setups. Test out various VPS commands to inspect the virtual deployment configurations:
      </p>

      {/* Terminal Output display window */}
      <div 
        ref={terminalRef}
        className="bg-black/80 border border-slate-950 p-4 rounded-xl font-mono text-xs h-72 overflow-y-auto space-y-2.5 shadow-inner"
      >
        {history.map((line, idx) => (
          <div key={idx} className="whitespace-pre-wrap leading-relaxed">
            {line.type === "input" ? (
              <span className="text-cyan-400 font-bold">{line.text}</span>
            ) : line.type === "error" ? (
              <span className="text-rose-400">{line.text}</span>
            ) : line.type === "success" ? (
              <span className="text-emerald-400">{line.text}</span>
            ) : (
              <span className="text-slate-300">{line.text}</span>
            )}
          </div>
        ))}
      </div>

      {/* Shortcuts */}
      <div className="flex flex-wrap gap-2 pt-1">
        {shortcuts.map((shortcut) => (
          <button
            key={shortcut.cmd}
            onClick={() => executeCommand(shortcut.cmd)}
            className="flex items-center gap-1.5 bg-slate-950/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-cyan-400 font-mono text-xs px-3 py-1.5 rounded-lg transition-all cursor-pointer"
          >
            <Play className="w-3 h-3 text-cyan-400 shrink-0" />
            {shortcut.label}
          </button>
        ))}
        <button
          onClick={() => executeCommand("clear")}
          className="flex items-center gap-1.5 bg-slate-950/60 hover:bg-rose-950/35 border border-slate-800 hover:border-rose-900/30 text-slate-400 hover:text-rose-400 font-mono text-xs px-3 py-1.5 rounded-lg transition-all ml-auto cursor-pointer"
        >
          <RefreshCw className="w-3 h-3 shrink-0" />
          Clear Log
        </button>
      </div>

      {/* Command prompt inputs */}
      <div className="flex flex-col sm:flex-row gap-2.5 sm:items-center bg-slate-950/80 border border-slate-800 p-2.5 rounded-xl">
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <span className="font-mono text-xs text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded shrink-0">
            patrick@kvm-vps:~$
          </span>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type 'help' or custom commands..."
            className="bg-transparent text-slate-100 font-mono text-xs focus:outline-none flex-1 placeholder:text-slate-600 min-w-0"
          />
        </div>
        <button
          onClick={() => executeCommand(inputValue)}
          className="bg-cyan-600 hover:bg-cyan-500 text-slate-950 hover:shadow-cyan-950/30 px-3 py-1.5 sm:py-1 rounded text-xs font-bold transition-all shrink-0 cursor-pointer w-full sm:w-auto text-center"
        >
          EXECUTE
        </button>
      </div>
    </div>
  );
}
