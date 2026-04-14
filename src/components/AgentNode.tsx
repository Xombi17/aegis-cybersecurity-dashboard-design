import { Agent } from '../types';

interface AgentNodeProps {
  agent: Agent;
  isSelected: boolean;
  onClick: () => void;
}

export function AgentNode({ agent, isSelected, onClick }: AgentNodeProps) {
  const statusColors = {
    safe: {
      bg: 'bg-emerald-500',
      glow: 'shadow-emerald-500/50',
      border: 'border-emerald-400',
      text: 'text-emerald-400',
    },
    suspicious: {
      bg: 'bg-yellow-500',
      glow: 'shadow-yellow-500/50',
      border: 'border-yellow-400',
      text: 'text-yellow-400',
    },
    quarantined: {
      bg: 'bg-red-500',
      glow: 'shadow-red-500/50',
      border: 'border-red-400',
      text: 'text-red-400',
    },
  };

  const colors = statusColors[agent.status];

  return (
    <div
      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 hover:scale-110"
      style={{
        left: `${agent.position.x}%`,
        top: `${agent.position.y}%`,
      }}
      onClick={onClick}
    >
      {/* Pulse animation for quarantined */}
      {agent.status === 'quarantined' && (
        <div className={`absolute inset-0 rounded-full ${colors.bg} animate-ping opacity-30`} style={{ width: '60px', height: '60px', marginLeft: '-10px', marginTop: '-10px' }} />
      )}

      {/* Main node */}
      <div
        className={`relative w-10 h-10 rounded-full ${colors.bg} shadow-lg ${colors.glow} flex items-center justify-center transition-all ${
          isSelected ? 'ring-4 ring-white/30 scale-125' : ''
        }`}
      >
        <span className="text-white text-xs font-bold">
          {agent.name.split('-')[0].substring(0, 2).toUpperCase()}
        </span>
      </div>

      {/* Risk indicator */}
      <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-slate-900 border-2 ${colors.border} flex items-center justify-center`}>
        <span className={`text-[8px] font-bold ${colors.text}`}>{agent.riskScore}</span>
      </div>

      {/* Label */}
      <div className={`absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs ${colors.text} font-medium`}>
        {agent.name.split('-')[0]}
      </div>
    </div>
  );
}
