export interface CareerExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  metrics: {
    label: string;
    value: string;
    impact: string;
  }[];
}

export interface SkillItem {
  name: string;
  category: "Languages" | "Backend" | "Frontend" | "DevOps & Cloud" | "Management & Agile";
  level: number; // 1-100 indicating relative proficiency for visual meters
  detail: string;
}

export interface ArchitectureNode {
  id: string;
  name: string;
  type: "client" | "gateway" | "api" | "kvm_vps" | "cloud_instance" | "load_balancer" | "database" | "redis_cache" | "custom_sh";
  x: number;
  y: number;
  cpu?: string;
  ram?: string;
  os?: string;
  appType?: string;
  ip?: string;
  port?: number;
}

export interface NodeConnection {
  fromId: string;
  toId: string;
  protocol: "HTTP/REST" | "WebSocket" | "TCP/Unix" | "SSH" | "gRPC";
}

export interface TerminalCommandResponse {
  output: string;
  dir: string;
}

export interface OptimizationLog {
  id: string;
  title: string;
  codeSnippet: string;
  result: string;
  timestamp: string;
}
