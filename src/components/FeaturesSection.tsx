import { Shield, Brain, Lock, Link, Network, FileSearch, Eye, Users } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Input Threat Detection',
    description: 'Advanced prompt injection scanner identifies malicious payloads hidden in content before they reach agents.',
    gradient: 'from-red-500 to-orange-500',
  },
  {
    icon: Brain,
    title: 'Behavioral Drift Monitoring',
    description: 'Agent fingerprinting tracks behavior over time, detecting subtle deviations that indicate compromise.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Lock,
    title: 'Pre-Execution Validation',
    description: 'Core firewall validates every action against security policies before allowing execution.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Eye,
    title: 'Real-Time Risk Scoring',
    description: 'Dynamic risk assessment provides instant visibility into agent health and system security.',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Users,
    title: 'Agent Quarantine System',
    description: 'Soft isolation contains compromised agents without affecting the rest of the system.',
    gradient: 'from-yellow-500 to-amber-500',
  },
  {
    icon: Link,
    title: 'Hash-Chained Audit Log',
    description: 'Tamper-proof cryptographic records enable full forensic analysis of all actions.',
    gradient: 'from-indigo-500 to-violet-500',
  },
  {
    icon: Network,
    title: 'Inter-Agent Trust Validation',
    description: 'Zero-trust verification between agents prevents compromise propagation.',
    gradient: 'from-rose-500 to-red-500',
  },
  {
    icon: FileSearch,
    title: 'Intent Analysis Engine',
    description: 'Deep analysis of agent decisions validates intent, not just outputs.',
    gradient: 'from-blue-500 to-cyan-500',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-slate-950 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-emerald-400 font-medium">Core Features</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Comprehensive{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Protection Suite
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            Eight integrated security modules working together to provide 
            complete protection for your autonomous agent infrastructure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Gradient glow on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />
              
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4 shadow-lg`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
