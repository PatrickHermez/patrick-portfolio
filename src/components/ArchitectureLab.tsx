import React, { useState, useRef, useEffect } from "react";
import { ArchitectureNode, NodeConnection } from "../types";
import { Copy, Plus, Trash2, HelpCircle, Activity, LayoutGrid, Check, Server, Database, Layers, ShieldCheck, Zap } from "lucide-react";

const NODE_TYPES = [
  { type: "client", label: "React Client (SPA)", icon: Layers, defaultCpu: "1 Core", defaultRam: "1 GB", defaultOs: "Browser" },
  { type: "gateway", label: "Node.js Network Gateway", icon: Server, defaultCpu: "2 vCPUs", defaultRam: "2 GB", defaultOs: "Alpine Linux" },
  { type: "database", label: "PostgreSQL Database", icon: Database, defaultCpu: "4 vCPUs", defaultRam: "8 GB", defaultOs: "Ubuntu Server" },
  { type: "redis_cache", label: "Redis memory cache", icon: Activity, defaultCpu: "1 vCPU", defaultRam: "4 GB", defaultOs: "Alpine Linux" },
  { type: "custom_sh", label: "systemd shell daemon", icon: Layers, defaultCpu: "0.5 vCPU", defaultRam: "512 MB", defaultOs: "Ubuntu Server" }
] as const;

// Preset Architecture topologies Patrick can swap in initially to test
const PRESETS = {
  vps_tier: {
    nodes: [
      { id: "node_1", name: "Client (React.js UI)", type: "client", x: 8, y: 30, os: "Web Client", cpu: "Browser User Agent", ram: "Desktop/Mobile" },
      { id: "node_2", name: "Express API network gateway", type: "gateway", x: 38, y: 30, os: "Ubuntu 22.04 LTS", cpu: "2x KVM vCPUs", ram: "4.0 GB", port: 3000, ip: "127.0.0.1" },
      { id: "node_3", name: "Durable Postgres Container", type: "database", x: 68, y: 30, os: "Debian Alpine", cpu: "2x KVM vCPUs", ram: "4.0 GB", port: 5432, ip: "127.0.0.1" }
    ] as ArchitectureNode[],
    connections: [
      { fromId: "node_1", toId: "node_2", protocol: "HTTP/REST" },
      { fromId: "node_2", toId: "node_3", protocol: "TCP/Unix" }
    ] as NodeConnection[]
  },
  cached_stack: {
    nodes: [
      { id: "node_1", name: "Browser client", type: "client", x: 8, y: 30, os: "Chrome/Safari", cpu: "Client Device", ram: "Desktop scale" },
      { id: "node_2", name: "Fastify Gateway core", type: "gateway", x: 38, y: 30, os: "Alpine Docker", cpu: "4x Core vCPU", ram: "4.0 GB", port: 3000, ip: "10.0.0.5" },
      { id: "node_3", name: "Postgres Storage", type: "database", x: 68, y: 55, os: "Postgres 16", cpu: "2x Core vCPU", ram: "8.0 GB", port: 5432, ip: "10.0.0.12" },
      { id: "node_4", name: "Redis Memory cache", type: "redis_cache", x: 68, y: 6, os: "Redis-Alpine", cpu: "1x Core vCPU", ram: "2.0 GB", port: 6379, ip: "10.0.0.15" }
    ] as ArchitectureNode[],
    connections: [
      { fromId: "node_1", toId: "node_2", protocol: "WebSocket" },
      { fromId: "node_2", toId: "node_4", protocol: "TCP/Unix" },
      { fromId: "node_2", toId: "node_3", protocol: "gRPC" }
    ] as NodeConnection[]
  }
};

export function ArchitectureLab() {
  const [nodes, setNodes] = useState<ArchitectureNode[]>(PRESETS.vps_tier.nodes);
  const [connections, setConnections] = useState<NodeConnection[]>(PRESETS.vps_tier.connections);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("node_2");
  const [connectingFromId, setConnectingFromId] = useState<string | null>(null);
  
  // Custom node placement forms
  const [newNodeName, setNewNodeName] = useState("Microservice Daemon");
  const [newNodeType, setNewNodeType] = useState<typeof NODE_TYPES[number]["type"]>("client");
  
  // New connection protocol state
  const [connectProtocol, setConnectProtocol] = useState<NodeConnection["protocol"]>("HTTP/REST");

  // Topology diagnostic results
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  // Drag-and-drop state trackers
  const canvasRef = useRef<HTMLDivElement>(null);
  const [draggedNode, setDraggedNode] = useState<{
    id: string;
    startX: number;
    startY: number;
    startNodeX: number;
    startNodeY: number;
  } | null>(null);

  // Global event listener hooks for dragging across viewport boundaries smoothly
  useEffect(() => {
    const handleGlobalMove = (e: MouseEvent) => {
      if (!draggedNode) return;
      const dx = e.clientX - draggedNode.startX;
      const dy = e.clientY - draggedNode.startY;
      
      // Calculate percentages dynamic on fixed 850x350 box layout
      const pctDx = (dx / 850) * 100;
      const pctDy = (dy / 350) * 100;
      
      let newX = Math.max(1, Math.min(76, draggedNode.startNodeX + pctDx));
      let newY = Math.max(4, Math.min(72, draggedNode.startNodeY + pctDy));
      
      setNodes(prev => prev.map(n => n.id === draggedNode.id ? { ...n, x: newX, y: newY } : n));
    };

    const handleGlobalUp = () => {
      setDraggedNode(null);
    };

    if (draggedNode) {
      window.addEventListener("mousemove", handleGlobalMove);
      window.addEventListener("mouseup", handleGlobalUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleGlobalMove);
      window.removeEventListener("mouseup", handleGlobalUp);
    };
  }, [draggedNode]);

  useEffect(() => {
    const handleGlobalTouchMove = (e: TouchEvent) => {
      if (!draggedNode) return;
      const touch = e.touches[0];
      if (!touch) return;
      const dx = touch.clientX - draggedNode.startX;
      const dy = touch.clientY - draggedNode.startY;
      
      const pctDx = (dx / 850) * 100;
      const pctDy = (dy / 350) * 100;
      
      let newX = Math.max(1, Math.min(76, draggedNode.startNodeX + pctDx));
      let newY = Math.max(4, Math.min(72, draggedNode.startNodeY + pctDy));
      
      setNodes(prev => prev.map(n => n.id === draggedNode.id ? { ...n, x: newX, y: newY } : n));
    };

    const handleGlobalTouchEnd = () => {
      setDraggedNode(null);
    };

    if (draggedNode) {
      window.addEventListener("touchmove", handleGlobalTouchMove, { passive: false });
      window.addEventListener("touchend", handleGlobalTouchEnd);
    }
    return () => {
      window.removeEventListener("touchmove", handleGlobalTouchMove);
      window.removeEventListener("touchend", handleGlobalTouchEnd);
    };
  }, [draggedNode]);

  const handleMouseDown = (e: React.MouseEvent, node: ArchitectureNode) => {
    if (connectingFromId) return;
    e.preventDefault();
    setSelectedNodeId(node.id);
    setDraggedNode({
      id: node.id,
      startX: e.clientX,
      startY: e.clientY,
      startNodeX: node.x,
      startNodeY: node.y
    });
  };

  const handleTouchStart = (e: React.TouchEvent, node: ArchitectureNode) => {
    if (connectingFromId) return;
    const touch = e.touches[0];
    if (!touch) return;
    setSelectedNodeId(node.id);
    setDraggedNode({
      id: node.id,
      startX: touch.clientX,
      startY: touch.clientY,
      startNodeX: node.x,
      startNodeY: node.y
    });
  };

  const loadPreset = (presetName: keyof typeof PRESETS) => {
    setNodes(PRESETS[presetName].nodes);
    setConnections(PRESETS[presetName].connections);
    setSelectedNodeId(PRESETS[presetName].nodes[0]?.id || null);
    setAiAnalysis(null);
  };

  const handleCreateNode = () => {
    const matchedType = NODE_TYPES.find(n => n.type === newNodeType)!;
    const blockId = `node_${Date.now()}`;
    const freshNode: ArchitectureNode = {
      id: blockId,
      name: newNodeName,
      type: newNodeType,
      x: 15 + Math.random() * 60,
      y: 15 + Math.random() * 60,
      os: matchedType.defaultOs,
      cpu: matchedType.defaultCpu,
      ram: matchedType.defaultRam,
      ip: `10.0.0.${Math.round(2 + Math.random() * 190)}`,
      port: newNodeType === "database" ? 5432 : newNodeType === "redis_cache" ? 6379 : 3000
    };

    setNodes(prev => [...prev, freshNode]);
    setSelectedNodeId(blockId);
  };

  const handleDeleteNode = (id: string) => {
    setNodes(prev => prev.filter(n => n.id !== id));
    setConnections(prev => prev.filter(conn => conn.fromId !== id && conn.toId !== id));
    if (selectedNodeId === id) setSelectedNodeId(null);
  };

  const startConnectionLine = (nodeId: string) => {
    setConnectingFromId(nodeId);
  };

  const finishConnectionLine = (targetNodeId: string) => {
    if (!connectingFromId || connectingFromId === targetNodeId) {
      setConnectingFromId(null);
      return;
    }

    // Check if link already exists
    const duplicate = connections.some(
      c => (c.fromId === connectingFromId && c.toId === targetNodeId) ||
           (c.fromId === targetNodeId && c.toId === connectingFromId)
    );

    if (!duplicate) {
      const link: NodeConnection = {
        fromId: connectingFromId,
        toId: targetNodeId,
        protocol: connectProtocol
      };
      setConnections(prev => [...prev, link]);
    }

    setConnectingFromId(null);
  };

  const handleDeleteConnection = (idx: number) => {
    setConnections(prev => prev.filter((_, i) => i !== idx));
  };

  const handleRequestArchitectureAudit = () => {
    setIsAnalyzing(true);
    setAiAnalysis(null);

    setTimeout(() => {
      const warnings: string[] = [];
      const stats: string[] = [];

      // Check duplicate IPs
      const ips = nodes.map(n => n.ip).filter(Boolean);
      const uniqueIps = new Set(ips);
      if (ips.length !== uniqueIps.size) {
        warnings.push("⚠️ **Duplicate IP allocation**: Multiple virtual host nodes are sharing the exact same localized private IP address. Ensure private network segmentation.");
      }

      // Check client ports/gateways
      const hasClient = nodes.some(n => n.type === "client");
      const hasGateway = nodes.some(n => n.type === "gateway");
      const hasDatabase = nodes.some(n => n.type === "database");

      if (hasClient && hasGateway) {
        const clientGatewayConn = connections.some(c => {
          const fromNode = nodes.find(n => n.id === c.fromId);
          const toNode = nodes.find(n => n.id === c.toId);
          return (fromNode?.type === "client" && toNode?.type === "gateway") ||
                 (fromNode?.type === "gateway" && toNode?.type === "client");
        });
        if (!clientGatewayConn) {
          warnings.push("⚠️ **Orphan Client Route**: The frontend client browser node is not linked to any backend gateway or reverse proxy layer. Client requests will fail to resolve.");
        }
      }

      if (hasDatabase && hasGateway) {
        const dbGatewayConn = connections.some(c => {
          const fromNode = nodes.find(n => n.id === c.fromId);
          const toNode = nodes.find(n => n.id === c.toId);
          return (fromNode?.type === "database" && toNode?.type === "gateway") ||
                 (fromNode?.type === "gateway" && toNode?.type === "database");
        });
        if (!dbGatewayConn) {
          warnings.push("⚠️ **Isolated Database Cluster**: The database instance has no communication vector leading to the gateway server. Establish a secure TCP tunnel.");
        }
      }

      // Connectivity of nodes
      nodes.forEach(n => {
        const hasConn = connections.some(c => c.fromId === n.id || c.toId === n.id);
        if (!hasConn && nodes.length > 1) {
          warnings.push(`⚠️ **Orphan Node Detected**: "${n.name}" is isolated and not referenced in any connection pipelines.`);
        }
      });

      // Resources check based on node type
      nodes.forEach(n => {
        if (n.type === "database") {
          const ramGb = parseFloat(n.ram || "0");
          if (ramGb < 4 && !isNaN(ramGb)) {
            warnings.push(`💡 **Database Memory Limit**: "${n.name}" has only ${n.ram} allocated. Productive PostgreSQL clusters on private VPS hosts perform optimally with at least 4GB of RAM.`);
          }
        }
      });

      stats.push(`- **Environment Scale**: ${nodes.length} Host Node${nodes.length !== 1 ? "s" : ""}, ${connections.length} Network Connection Vector${connections.length !== 1 ? "s" : ""}.`);
      stats.push(`- **Gateway Gateway Status**: ${hasGateway ? "Active & Bound" : "No active gateway detected."}`);
      stats.push(`- **Database Instance Status**: ${hasDatabase ? "Online" : "None detected."}`);

      const reportMarkdown = `### 💻 Topology Validation Diagnostics Report

Here is the system compiler diagnostics review of the architectural configuration maps for **Patrick Hermez's standard full-stack setup**:

#### 📊 Host System Metrics
${stats.join("\n")}

#### 🔍 Performance & Isolation Inspections
${warnings.length === 0 
  ? "✅ **Optimal Topology!** No resource collisions or orphaned services detected. Gateway routing vectors are cleanly isolated." 
  : warnings.map(w => w).join("\n\n")}

#### 🛠️ Production Recommendations
1. **Hostinger KVM Setup**: Best matching setting is Alpine Linux host nodes behind Nginx with unix sockets for lower latency.
2. **Horizontal Scaling**: Put Redis and microservices on private IPs inside localized Docker containers to secure communication.`;

      setAiAnalysis(reportMarkdown);
      setIsAnalyzing(false);
    }, 800);
  };

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  return (
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-6 backdrop-blur-md">
      <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <LayoutGrid className="w-5 h-5 text-cyan-400" />
          <h4 className="font-sans font-bold text-slate-100 text-sm">Interactive Architecture Designer</h4>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => loadPreset("vps_tier")}
            className="font-mono text-[10px] bg-slate-950/80 hover:bg-slate-920 text-slate-400 hover:text-cyan-400 border border-slate-800 px-2.5 py-1 rounded"
          >
            Load VPS Tier Preset
          </button>
          <button
            onClick={() => loadPreset("cached_stack")}
            className="font-mono text-[10px] bg-slate-950/80 hover:bg-slate-920 text-slate-400 hover:text-cyan-400 border border-slate-800 px-2.5 py-1 rounded"
          >
            Load Cached Stack Preset
          </button>
        </div>
      </div>

      <p className="text-slate-400 text-xs">
        Design and map Patrick Hermez's standard full-stack topologies. Add network blocks (Express controllers, memory caching containers, structural browsers), define routing protocols, and click **Validate System Topology** to compile an instant offline micro-architect diagnostic report.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-1">
        {/* Topology builder panel */}
        <div className="lg:col-span-8 space-y-4">
          {/* Builder Canvas Box - Horizontal scroll container for perfect viewport isolation */}
          <div className="border border-slate-900 rounded-xl overflow-x-auto overflow-y-hidden bg-slate-950/80 shadow-inner scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-slate-950">
            <div 
              ref={canvasRef}
              className="w-[850px] h-[360px] relative select-none p-4 flex flex-col justify-between"
            >
              <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
              
              {/* Legend / Status headers info */}
              <div className="absolute top-3 left-3 flex gap-4 font-mono text-[9px] text-slate-500 z-10 select-none pointer-events-none">
                <span>⚡ Drag any node card to reposition in real-time</span>
                <span>● Active Link Routing: v3.5L</span>
              </div>

              <div className="relative flex-1 h-[270px]">
                {/* SVG connection overlays */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                  <defs>
                    <marker
                      id="arrow"
                      viewBox="0 0 10 10"
                      refX="22"
                      refY="5"
                      markerWidth="5"
                      markerHeight="5"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#22d3ee" />
                    </marker>
                  </defs>

                  {connections.map((conn, idx) => {
                    const nodeFrom = nodes.find(n => n.id === conn.fromId);
                    const nodeTo = nodes.find(n => n.id === conn.toId);
                    if (!nodeFrom || !nodeTo) return null;

                    // Compute offsets to center lines inside node cards of size 185px (approx 21.7% width)
                    const fromX = nodeFrom.x + 10.8;
                    const fromY = nodeFrom.y + 11.5;
                    const toX = nodeTo.x + 10.8;
                    const toY = nodeTo.y + 11.5;

                    // Translate percentages into canvas pixels for absolute floating labels
                    const fromPixelX = (fromX / 100) * 850;
                    const fromPixelY = (fromY / 100) * 270;
                    const toPixelX = (toX / 100) * 850;
                    const toPixelY = (toY / 100) * 270;

                    const midX = (fromPixelX + toPixelX) / 2;
                    const midY = (fromPixelY + toPixelY) / 2;

                    return (
                      <g key={idx}>
                        {/* Shadow line */}
                        <line
                          x1={`${fromX}%`}
                          y1={`${fromY}%`}
                          x2={`${toX}%`}
                          y2={`${toY}%`}
                          stroke="#082f49"
                          strokeWidth="4"
                          className="opacity-40"
                        />
                        {/* Interactive Main vector */}
                        <line
                          x1={`${fromX}%`}
                          y1={`${fromY}%`}
                          x2={`${toX}%`}
                          y2={`${toY}%`}
                          stroke={selectedNodeId === nodeFrom.id || selectedNodeId === nodeTo.id ? "#22d3ee" : "#0891b2"}
                          strokeWidth="1.5"
                          strokeDasharray={conn.protocol === "WebSocket" || conn.protocol === "gRPC" ? "4,4" : "none"}
                          markerEnd="url(#arrow)"
                          className="transition-colors duration-200"
                        />
                        {/* Floating protocol text box */}
                        <g transform={`translate(${midX}, ${midY})`}>
                          <rect
                            x="-38"
                            y="-8"
                            width="76"
                            height="16"
                            rx="4"
                            fill="#020617"
                            stroke={selectedNodeId === nodeFrom.id || selectedNodeId === nodeTo.id ? "#22d3ee" : "#1e293b"}
                            strokeWidth="1"
                          />
                          <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="#94a3b8"
                            className="font-mono text-[8px] font-bold"
                            style={{ fontSize: "8px" }}
                          >
                            {conn.protocol}
                          </text>
                        </g>
                      </g>
                    );
                  })}
                </svg>

                {/* Placement Node items */}
                {nodes.map((node) => {
                  const isSelected = selectedNodeId === node.id;
                  const isLinkingSource = connectingFromId === node.id;
                  const matchedTypeInfo = NODE_TYPES.find(n => n.type === node.type);
                  const NodeIcon = matchedTypeInfo?.icon || Server;

                  return (
                    <div
                      key={node.id}
                      onMouseDown={(e) => handleMouseDown(e, node)}
                      onTouchStart={(e) => handleTouchStart(e, node)}
                      onClick={() => {
                        if (connectingFromId) {
                          finishConnectionLine(node.id);
                        }
                      }}
                      style={{ 
                        left: `${node.x}%`, 
                        top: `${node.y}%`,
                        width: "185px"
                      }}
                      className={`absolute p-3.5 rounded-xl border flex flex-col space-y-1 bg-slate-900/95 hover:bg-slate-900 cursor-grab active:cursor-grabbing shadow-lg text-left select-none transition-shadow duration-200 z-20 ${
                        isSelected 
                          ? "border-cyan-500 shadow-cyan-950/20 ring-1 ring-cyan-500/20" 
                          : isLinkingSource 
                          ? "border-amber-500 animate-pulse bg-amber-950/40"
                          : "border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`p-1 w-6 h-6 rounded flex items-center justify-center ${isSelected ? "text-cyan-400 bg-cyan-950/30" : "text-slate-400 bg-slate-950"}`}>
                          <NodeIcon className="w-3.5 h-3.5" />
                        </div>
                        <span className="font-sans font-bold text-[11px] text-slate-100 whitespace-nowrap overflow-hidden text-ellipsis">{node.name}</span>
                      </div>
                      <div className="flex gap-1.5 font-mono text-[9px] text-slate-400">
                        <span>IP: {node.ip || "10.0.0.1"}</span>
                        <span>•</span>
                        <span>Port: {node.port || 3000}</span>
                      </div>

                      <div className="flex gap-1.5 pt-1.5 border-t border-slate-800 mt-1 select-none">
                        <button
                          onMouseDown={(e) => e.stopPropagation()}
                          onTouchStart={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            startConnectionLine(node.id);
                          }}
                          className="font-mono text-[8px] text-cyan-450 bg-cyan-950/20 px-1 py-0.5 rounded border border-cyan-900 hover:bg-cyan-900/40 cursor-pointer"
                        >
                          Link Node
                        </button>
                        <button
                          onMouseDown={(e) => e.stopPropagation()}
                          onTouchStart={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteNode(node.id);
                          }}
                          className="font-mono text-[8px] text-rose-400 bg-rose-950/20 px-1.5 py-0.5 rounded border border-rose-900/80 hover:bg-rose-900/40 cursor-pointer"
                        >
                          Bin
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Linking helper popup */}
                {connectingFromId && (
                  <div className="absolute top-2 right-2 bg-amber-950/40 border border-amber-950 text-amber-500 font-mono text-[9px] px-3 py-1.5 rounded-lg animate-pulse z-30">
                    Select matching node to connect via <span className="font-bold underline">{connectProtocol}</span>
                  </div>
                )}
              </div>

              {/* Quick-add console bottom */}
              <div className="font-mono text-[10.5px] border-t border-slate-800/40 pt-3 flex gap-2 justify-between flex-wrap z-10">
                <div className="flex gap-2 items-center flex-wrap">
                  <input
                    type="text"
                    value={newNodeName}
                    onChange={(e) => setNewNodeName(e.target.value)}
                    className="bg-slate-900 text-slate-200 border border-slate-800/85 rounded px-2.5 py-1 focus:outline-none placeholder:text-slate-600 w-36"
                    placeholder="App core cluster..."
                  />
                  
                  <select
                    value={newNodeType}
                    onChange={(e) => setNewNodeType(e.target.value as any)}
                    className="bg-slate-900 text-slate-300 border border-slate-850 rounded px-2.5 py-1 focus:outline-none"
                  >
                    <option value="client">React UI Core</option>
                    <option value="gateway">Node.js API Route</option>
                    <option value="database">PostgreSQL Database</option>
                    <option value="redis_cache">Redis Cache Db</option>
                    <option value="custom_sh">custom system daemon</option>
                  </select>
                </div>

                <button
                  onClick={handleCreateNode}
                  className="bg-slate-900/60 hover:bg-slate-900 text-cyan-400 border border-slate-800 hover:border-slate-700 px-3 py-1 rounded flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Node
                </button>
              </div>
            </div>
          </div>

          {/* Configured links list view */}
          <div className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl">
            <h5 className="font-mono text-[10.5px] font-semibold text-slate-400 mb-3 uppercase tracking-wider">Configured Connection vectors ({connections.length})</h5>
            <div className="flex gap-2.5 items-center mb-3 text-xs font-mono">
              <span className="text-slate-500">Global link Protocol:</span>
              <select
                value={connectProtocol}
                onChange={(e) => setConnectProtocol(e.target.value as any)}
                className="bg-slate-900 text-cyan-350 border border-slate-800 rounded px-2 py-1 focus:outline-none"
              >
                <option value="HTTP/REST">HTTP RESTful Tunnel</option>
                <option value="WebSocket">High-velocity WebSocket</option>
                <option value="TCP/Unix">Localized Unix Socket</option>
                <option value="gRPC">TCP Client Tunnel Core</option>
                <option value="SSH">SSH Secure forwarding</option>
              </select>
            </div>

            {connections.length === 0 ? (
              <p className="font-mono text-[10px] text-slate-600">No core communication links configured. Pick "Link Node" on elements above to thread networks.</p>
            ) : (
              <div className="flex flex-wrap gap-2 text-[10px] font-mono">
                {connections.map((conn, idx) => {
                  const nodeFrom = nodes.find(n => n.id === conn.fromId);
                  const nodeTo = nodes.find(n => n.id === conn.toId);

                  return (
                    <div key={idx} className="bg-slate-900 border border-slate-800/80 px-2.5 py-1 rounded-lg flex items-center gap-2 text-slate-400">
                      <span className="text-slate-200 font-bold">{nodeFrom?.name || "App"}</span>
                      <span className="text-cyan-500">&rarr;</span>
                      <span className="text-slate-350">{conn.protocol}</span>
                      <span className="text-cyan-500">&rarr;</span>
                      <span className="text-slate-200 font-bold">{nodeTo?.name || "Server"}</span>
                      <button
                        onClick={() => handleDeleteConnection(idx)}
                        className="text-slate-650 hover:text-rose-450 px-1 ml-1 cursor-pointer"
                      >
                        &times;
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Selected target config inputs & AI reviewer panel */}
        <div className="lg:col-span-4 space-y-4">
          {/* Item details */}
          <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl space-y-3 font-mono text-xs">
            <h5 className="text-[11px] text-slate-500 uppercase pb-1.5 border-b border-slate-900">Resource Specs</h5>
            
            {selectedNode ? (
              <div className="space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Instance Class:</span>
                  <span className="text-slate-300 capitalize">{selectedNode.type.replace("_", " ")}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-1">Node Target Identity:</span>
                  <input
                    type="text"
                    value={selectedNode.name}
                    onChange={(e) => {
                      const updatedName = e.target.value;
                      setNodes(prev => prev.map(n => n.id === selectedNode.id ? { ...n, name: updatedName } : n));
                    }}
                    className="w-full bg-slate-900 border border-slate-800 text-slate-100 rounded px-2.5 py-1 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-500 block mb-1">RAM:</span>
                    <input
                      type="text"
                      value={selectedNode.ram || ""}
                      onChange={(e) => {
                        const v = e.target.value;
                        setNodes(prev => prev.map(n => n.id === selectedNode.id ? { ...n, ram: v } : n));
                      }}
                      className="w-full bg-slate-900 border border-slate-800 text-slate-100 rounded px-2.5 py-1 focus:outline-none"
                    />
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">KVM vCPUs:</span>
                    <input
                      type="text"
                      value={selectedNode.cpu || ""}
                      onChange={(e) => {
                        const v = e.target.value;
                        setNodes(prev => prev.map(n => n.id === selectedNode.id ? { ...n, cpu: v } : n));
                      }}
                      className="w-full bg-slate-900 border border-slate-800 text-slate-100 rounded px-2.5 py-1 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-500 block mb-1">Local Port:</span>
                    <input
                      type="number"
                      value={selectedNode.port || 3000}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setNodes(prev => prev.map(n => n.id === selectedNode.id ? { ...n, port: v } : n));
                      }}
                      className="w-full bg-slate-900 border border-slate-800 text-slate-100 rounded px-2.5 py-1 focus:outline-none"
                    />
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">Virtual IP:</span>
                    <input
                      type="text"
                      value={selectedNode.ip || "10.0.0.1"}
                      onChange={(e) => {
                        const v = e.target.value;
                        setNodes(prev => prev.map(n => n.id === selectedNode.id ? { ...n, ip: v } : n));
                      }}
                      className="w-full bg-slate-900 border border-slate-800 text-slate-100 rounded px-2.5 py-1 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-slate-600 text-[10px] leading-relaxed">No node targeted. Click elements in the topology planner to view and tune physical properties.</p>
            )}
          </div>

          <button
            onClick={handleRequestArchitectureAudit}
            disabled={isAnalyzing}
            className={`w-full py-3 h-12 rounded-xl text-center font-sans font-bold flex items-center justify-center gap-1.5 transition-all text-xs border ${
              isAnalyzing
                ? "bg-slate-855 border-slate-800 text-slate-500 cursor-not-allowed"
                : "bg-cyan-600 border-cyan-500 text-slate-950 cursor-pointer hover:shadow-cyan-950/35 hover:scale-[1.01]"
            }`}
          >
            <ShieldCheck className={`w-4 h-4 ${isAnalyzing ? "animate-pulse" : "fill-current"}`} />
            {isAnalyzing ? "VECTORS COMPILING..." : "VALIDATE SYSTEM ARCHITECTURE"}
          </button>
        </div>
      </div>

      {/* Review Box Result bottom */}
      {isAnalyzing ? (
        <div className="bg-slate-950/80 border border-slate-800 p-6 rounded-xl text-center flex flex-col items-center justify-center space-y-2">
          <div className="w-8 h-8 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin"></div>
          <span className="font-mono text-xs text-slate-400">Evaluating network vectors and resource boundaries...</span>
        </div>
      ) : aiAnalysis ? (
        <div className="bg-slate-950/40 border border-slate-800 p-6 rounded-xl space-y-4">
          <h5 className="font-mono text-xs font-semibold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider border-b border-slate-900 pb-3">
            <Zap className="w-3.5 h-3.5 fill-current animate-bounce" />
            DevOps Topology Evaluation Complete
          </h5>
          <div className="text-xs text-slate-350 leading-relaxed font-sans space-y-3 whitespace-pre-wrap">
            {aiAnalysis}
          </div>
        </div>
      ) : null}
    </div>
  );
}
