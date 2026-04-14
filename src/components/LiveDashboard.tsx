import { useState } from 'react';
import { Play, Pause, AlertTriangle, Shield, Activity, Cpu, Clock, Zap, ChevronRight, Link } from 'lucide-react';
import { Agent, LogEntry, AuditBlock, SystemMetrics } from '../types';
import { AgentNode } from './AgentNode';

interface LiveDashboardProps {
  agents: Agent[];
  logs: LogEntry[];
  auditBlocks: AuditBlock[];
  metrics: SystemMetrics;
  isRunning: boolean;
  setIsRunning: (running: boolean) => void;
  onTriggerAttack: () => void;
  attackInProgress: boolean;
}

export function LiveDashboard({
  agents,
  logs,
  auditBlocks,
  metrics,
  isRunning,
  setIsRunning,
  onTriggerAttack,
  attackInProgress,
}: LiveDashboardProps) {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [activeTab, setActiveTab] = useState<'logs' | 'audit'>('logs');

  const getLogTypeStyles = (type: LogEntry['type']) => {
    switch (type) {
      case 'alert':
        return 'text-red-400 bg-red-500/10';
      case 'warning':
        return 'text-yellow-400 bg-yellow-500/10';
      case 'blocked':
        return 'text-orange-400 bg-orange-500/10';
      case 'success':
        return 'text-emerald-400 bg-emerald-500/10';
      default:
        return 'text-slate-400 bg-slate-500/10';
    }
  };

  return (
    <section id="live-demo" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
            <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-sm text-cyan-400 font-medium">Live Simulation</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Real-Time{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Security Dashboard
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Watch AEGIS protect a network of autonomous agents in real-time. 
            Trigger an attack to see detection, blocking, and quarantine in action.
          </p>
        </div>

        {/* Dashboard Container */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl overflow-hidden">
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-cyan-400" />
                <span className="text-white font-semibold">AEGIS Control Center</span>
              </div>
              <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${isRunning ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
                <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
                <span className="text-sm">{isRunning ? 'Active' : 'Paused'}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
              >
                {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isRunning ? 'Pause' : 'Resume'}
              </button>
              <button
                onClick={onTriggerAttack}
                disabled={attackInProgress}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                  attackInProgress
                    ? 'bg-red-500/20 text-red-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-red-500 to-orange-500 text-white hover:scale-105'
                }`}
              >
                <AlertTriangle className="w-4 h-4" />
                {attackInProgress ? 'Attack in Progress...' : 'Trigger Attack'}
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-3 gap-0">
            {/* Agent Network Graph */}
            <div className="lg:col-span-2 p-6 border-r border-slate-800">
              <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                Agent Network
              </h3>
              <div className="relative h-[400px] bg-slate-950/50 rounded-2xl border border-slate-800 overflow-hidden">
                {/* Connection lines */}
                <svg className="absolute inset-0 w-full h-full">
                  {agents.map((agent) =>
                    agent.connections.map((connId) => {
                      const connectedAgent = agents.find((a) => a.id === connId);
                      if (!connectedAgent) return null;
                      const isQuarantined = agent.status === 'quarantined' || connectedAgent.status === 'quarantined';
                      return (
                        <line
                          key={`${agent.id}-${connId}`}
                          x1={`${agent.position.x}%`}
                          y1={`${agent.position.y}%`}
                          x2={`${connectedAgent.position.x}%`}
                          y2={`${connectedAgent.position.y}%`}
                          stroke={isQuarantined ? '#ef4444' : '#334155'}
                          strokeWidth={isQuarantined ? 2 : 1}
                          strokeDasharray={isQuarantined ? '5,5' : 'none'}
                          className={isQuarantined ? 'animate-pulse' : ''}
                        />
                      );
                    })
                  )}
                </svg>

                {/* Agent nodes */}
                {agents.map((agent) => (
                  <AgentNode
                    key={agent.id}
                    agent={agent}
                    isSelected={selectedAgent?.id === agent.id}
                    onClick={() => setSelectedAgent(agent)}
                  />
                ))}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-slate-400">Safe</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="text-slate-400">Suspicious</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="text-slate-400">Quarantined</span>
                  </div>
                </div>
              </div>

              {/* Selected Agent Details */}
              {selectedAgent && (
                <div className="mt-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-white">{selectedAgent.name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      selectedAgent.status === 'safe' ? 'bg-emerald-500/20 text-emerald-400' :
                      selectedAgent.status === 'suspicious' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {selectedAgent.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="text-slate-500">Risk Score</div>
                      <div className="text-white font-semibold">{selectedAgent.riskScore}%</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Drift Score</div>
                      <div className="text-white font-semibold">{selectedAgent.driftScore}%</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Actions Blocked</div>
                      <div className="text-red-400 font-semibold">{selectedAgent.actionsBlocked}</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Actions Allowed</div>
                      <div className="text-emerald-400 font-semibold">{selectedAgent.actionsAllowed}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="flex flex-col">
              {/* Metrics */}
              <div className="p-6 border-b border-slate-800">
                <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  System Metrics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                      <Clock className="w-3 h-3" />
                      Latency
                    </div>
                    <div className="text-2xl font-bold text-cyan-400">{Math.round(metrics.latency)}ms</div>
                  </div>
                  <div className="bg-slate-800/50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                      <Zap className="w-3 h-3" />
                      Health
                    </div>
                    <div className={`text-2xl font-bold ${metrics.systemHealth >= 95 ? 'text-emerald-400' : metrics.systemHealth >= 80 ? 'text-yellow-400' : 'text-red-400'}`}>
                      {metrics.systemHealth}%
                    </div>
                  </div>
                  <div className="bg-slate-800/50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                      <AlertTriangle className="w-3 h-3" />
                      Threats
                    </div>
                    <div className="text-2xl font-bold text-red-400">{metrics.threatsDetected}</div>
                  </div>
                  <div className="bg-slate-800/50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                      <Shield className="w-3 h-3" />
                      Blocked
                    </div>
                    <div className="text-2xl font-bold text-orange-400">{metrics.actionsBlocked}</div>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-slate-800">
                <button
                  onClick={() => setActiveTab('logs')}
                  className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'logs'
                      ? 'text-cyan-400 border-b-2 border-cyan-400'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  Live Logs
                </button>
                <button
                  onClick={() => setActiveTab('audit')}
                  className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'audit'
                      ? 'text-cyan-400 border-b-2 border-cyan-400'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  Audit Chain
                </button>
              </div>

              {/* Logs / Audit Content */}
              <div className="flex-1 overflow-y-auto max-h-[300px] p-4 space-y-2">
                {activeTab === 'logs' ? (
                  logs.length === 0 ? (
                    <div className="text-slate-500 text-center py-8">
                      Monitoring active. Logs will appear here.
                    </div>
                  ) : (
                    logs.map((log) => (
                      <div
                        key={log.id}
                        className={`p-3 rounded-lg text-sm ${getLogTypeStyles(log.type)}`}
                      >
                        <div className="flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-mono text-xs opacity-60">
                              {log.timestamp.toLocaleTimeString()}
                            </div>
                            <div>{log.message}</div>
                          </div>
                        </div>
                      </div>
                    ))
                  )
                ) : (
                  auditBlocks.length === 0 ? (
                    <div className="text-slate-500 text-center py-8">
                      No audit entries yet.
                    </div>
                  ) : (
                    auditBlocks.map((block, index) => (
                      <div
                        key={block.id}
                        className="relative"
                      >
                        {index < auditBlocks.length - 1 && (
                          <div className="absolute left-3 top-8 bottom-0 w-0.5 bg-slate-700" />
                        )}
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                            <Link className="w-3 h-3 text-white" />
                          </div>
                          <div className="flex-1 bg-slate-800/50 rounded-lg p-3">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-slate-400 text-xs font-mono">
                                {block.timestamp.toLocaleTimeString()}
                              </span>
                              {block.verified && (
                                <span className="text-emerald-400 text-xs">✓ Verified</span>
                              )}
                            </div>
                            <div className="text-white text-sm mb-2">{block.action}</div>
                            <div className="text-xs font-mono text-slate-500 truncate">
                              Hash: {block.hash}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
