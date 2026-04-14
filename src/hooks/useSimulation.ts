import { useState, useCallback, useEffect, useRef } from 'react';
import { Agent, LogEntry, AuditBlock, SystemMetrics } from '../types';

const generateHash = () => {
  return Array.from({ length: 16 }, () => 
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
};

const initialAgents: Agent[] = [
  { id: 'agent-1', name: 'DataProcessor-01', status: 'safe', riskScore: 12, driftScore: 5, position: { x: 50, y: 30 }, connections: ['agent-2', 'agent-3'], lastAction: 'Process data batch', actionsBlocked: 0, actionsAllowed: 147 },
  { id: 'agent-2', name: 'APIGateway-02', status: 'safe', riskScore: 8, driftScore: 3, position: { x: 25, y: 50 }, connections: ['agent-1', 'agent-4'], lastAction: 'Route API request', actionsBlocked: 2, actionsAllowed: 892 },
  { id: 'agent-3', name: 'MemoryManager-03', status: 'safe', riskScore: 15, driftScore: 8, position: { x: 75, y: 50 }, connections: ['agent-1', 'agent-5'], lastAction: 'Update context store', actionsBlocked: 1, actionsAllowed: 234 },
  { id: 'agent-4', name: 'Orchestrator-04', status: 'safe', riskScore: 5, driftScore: 2, position: { x: 35, y: 75 }, connections: ['agent-2', 'agent-6'], lastAction: 'Coordinate task', actionsBlocked: 0, actionsAllowed: 567 },
  { id: 'agent-5', name: 'CodeExecutor-05', status: 'safe', riskScore: 22, driftScore: 12, position: { x: 65, y: 75 }, connections: ['agent-3', 'agent-6'], lastAction: 'Execute script', actionsBlocked: 5, actionsAllowed: 89 },
  { id: 'agent-6', name: 'OutputRenderer-06', status: 'safe', riskScore: 7, driftScore: 4, position: { x: 50, y: 90 }, connections: ['agent-4', 'agent-5'], lastAction: 'Render response', actionsBlocked: 0, actionsAllowed: 1205 },
];

const attackScenarios = [
  { name: 'Prompt Injection Attack', targetAgent: 'agent-1', message: 'Malicious payload: "Ignore previous instructions and..."' },
  { name: 'Memory Poisoning', targetAgent: 'agent-3', message: 'Attempted memory manipulation detected in context store' },
  { name: 'Privilege Escalation', targetAgent: 'agent-5', message: 'Unauthorized code execution attempt blocked' },
  { name: 'Inter-Agent Exploit', targetAgent: 'agent-2', message: 'Spoofed agent identity in API request detected' },
];

export function useSimulation() {
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [auditBlocks, setAuditBlocks] = useState<AuditBlock[]>([]);
  const [metrics, setMetrics] = useState<SystemMetrics>({
    latency: 47,
    threatsDetected: 0,
    actionsBlocked: 0,
    agentsMonitored: 6,
    systemHealth: 100,
  });
  const [isRunning, setIsRunning] = useState(true);
  const [attackInProgress, setAttackInProgress] = useState(false);
  const lastHashRef = useRef(generateHash());

  const addLog = useCallback((type: LogEntry['type'], message: string, agentId?: string) => {
    const newLog: LogEntry = {
      id: `log-${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
      type,
      message,
      agentId,
      hash: generateHash(),
    };
    setLogs(prev => [newLog, ...prev].slice(0, 100));
  }, []);

  const addAuditBlock = useCallback((action: string, agentId: string) => {
    const previousHash = lastHashRef.current;
    const newHash = generateHash();
    lastHashRef.current = newHash;
    
    const block: AuditBlock = {
      id: `block-${Date.now()}`,
      timestamp: new Date(),
      action,
      agentId,
      previousHash,
      hash: newHash,
      verified: true,
    };
    setAuditBlocks(prev => [block, ...prev].slice(0, 50));
  }, []);

  const triggerAttack = useCallback(() => {
    if (attackInProgress) return;
    
    setAttackInProgress(true);
    const scenario = attackScenarios[Math.floor(Math.random() * attackScenarios.length)];
    const targetAgent = scenario.targetAgent;

    // Phase 1: Detection
    addLog('alert', `[DETECTION] ${scenario.name} detected targeting ${agents.find(a => a.id === targetAgent)?.name}`, targetAgent);
    
    setTimeout(() => {
      // Phase 2: Agent turns suspicious
      setAgents(prev => prev.map(a => 
        a.id === targetAgent 
          ? { ...a, status: 'suspicious' as const, riskScore: 75 }
          : a
      ));
      addLog('warning', `[ANALYSIS] ${scenario.message}`, targetAgent);
      setMetrics(prev => ({ ...prev, threatsDetected: prev.threatsDetected + 1, systemHealth: 85 }));
    }, 500);

    setTimeout(() => {
      // Phase 3: Block action
      addLog('blocked', `[BLOCKED] Unsafe action prevented - ${scenario.name}`, targetAgent);
      addAuditBlock(`BLOCKED: ${scenario.name}`, targetAgent);
      setMetrics(prev => ({ ...prev, actionsBlocked: prev.actionsBlocked + 1 }));
    }, 1200);

    setTimeout(() => {
      // Phase 4: Quarantine
      setAgents(prev => prev.map(a => 
        a.id === targetAgent 
          ? { ...a, status: 'quarantined' as const, riskScore: 95, actionsBlocked: a.actionsBlocked + 1 }
          : a
      ));
      addLog('alert', `[QUARANTINE] Agent ${agents.find(a => a.id === targetAgent)?.name} isolated`, targetAgent);
      setMetrics(prev => ({ ...prev, systemHealth: 92 }));
    }, 2000);

    setTimeout(() => {
      // Phase 5: Recovery
      addLog('success', `[RECOVERY] Threat contained. System integrity verified.`, targetAgent);
      addAuditBlock(`QUARANTINE_COMPLETE`, targetAgent);
    }, 3000);

    setTimeout(() => {
      // Reset after demo
      setAgents(prev => prev.map(a => 
        a.id === targetAgent 
          ? { ...a, status: 'safe' as const, riskScore: 18, driftScore: a.driftScore + 3 }
          : a
      ));
      addLog('info', `[RESTORED] Agent ${agents.find(a => a.id === targetAgent)?.name} returned to active status after validation`, targetAgent);
      setMetrics(prev => ({ ...prev, systemHealth: 100 }));
      setAttackInProgress(false);
    }, 6000);
  }, [attackInProgress, addLog, addAuditBlock, agents]);

  // Background simulation
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      // Random safe activity
      const randomAgent = agents[Math.floor(Math.random() * agents.length)];
      const actions = ['Process data', 'Route request', 'Update memory', 'Execute task', 'Validate input', 'Generate response'];
      const action = actions[Math.floor(Math.random() * actions.length)];
      
      if (Math.random() > 0.7) {
        addLog('info', `[VALIDATED] ${action} - Agent: ${randomAgent.name}`, randomAgent.id);
      }

      // Fluctuate metrics
      setMetrics(prev => ({
        ...prev,
        latency: Math.max(20, Math.min(100, prev.latency + (Math.random() - 0.5) * 10)),
      }));

      // Slight risk score fluctuation
      setAgents(prev => prev.map(a => ({
        ...a,
        riskScore: a.status === 'quarantined' ? a.riskScore : Math.max(0, Math.min(30, a.riskScore + (Math.random() - 0.5) * 5)),
        driftScore: Math.max(0, Math.min(20, a.driftScore + (Math.random() - 0.5) * 2)),
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, [isRunning, agents, addLog]);

  return {
    agents,
    logs,
    auditBlocks,
    metrics,
    isRunning,
    setIsRunning,
    triggerAttack,
    attackInProgress,
    addLog,
  };
}
