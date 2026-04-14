export interface Agent {
  id: string;
  name: string;
  status: 'safe' | 'suspicious' | 'quarantined';
  riskScore: number;
  driftScore: number;
  position: { x: number; y: number };
  connections: string[];
  lastAction: string;
  actionsBlocked: number;
  actionsAllowed: number;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  type: 'info' | 'warning' | 'alert' | 'blocked' | 'success';
  message: string;
  agentId?: string;
  hash?: string;
}

export interface AuditBlock {
  id: string;
  timestamp: Date;
  action: string;
  agentId: string;
  previousHash: string;
  hash: string;
  verified: boolean;
}

export interface SystemMetrics {
  latency: number;
  threatsDetected: number;
  actionsBlocked: number;
  agentsMonitored: number;
  systemHealth: number;
}
