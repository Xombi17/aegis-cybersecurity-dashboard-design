import { AlertTriangle, Brain, Network, Zap } from 'lucide-react';

const problems = [
  {
    icon: AlertTriangle,
    title: 'Prompt Injection',
    description: 'Malicious payloads hidden in normal content hijack agent behavior without detection.',
    color: 'red',
  },
  {
    icon: Brain,
    title: 'Behavioral Drift',
    description: 'Silent corruption through memory updates causes agents to deviate from intended behavior.',
    color: 'orange',
  },
  {
    icon: Network,
    title: 'No Trust Boundaries',
    description: 'Unverified inter-agent communication allows compromised agents to spread attacks.',
    color: 'yellow',
  },
  {
    icon: Zap,
    title: 'Cascade Failures',
    description: 'A single compromised agent can trigger system-wide failures in autonomous networks.',
    color: 'red',
  },
];

export function ProblemSection() {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Warning stripes */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#ef4444,#ef4444_10px,transparent_10px,transparent_20px)]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-400 font-medium">Critical Security Gap</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Autonomous Agents Are{' '}
            <span className="text-red-500">Vulnerable</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            Traditional security systems fail because they operate outside the decision loop, 
            focus on outputs instead of intent, and cannot scale to real-time agent networks.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className="group relative bg-slate-900/50 border border-slate-800 rounded-2xl p-8 hover:border-red-500/30 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 rounded-2xl bg-${problem.color}-500/5 opacity-0 group-hover:opacity-100 transition-opacity`} />
              
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-red-500/10 border border-red-500/20 mb-6`}>
                <problem.icon className="w-7 h-7 text-red-400" />
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{problem.title}</h3>
              <p className="text-slate-400 leading-relaxed">{problem.description}</p>

              {/* Animated corner */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              </div>
            </div>
          ))}
        </div>

        {/* Traditional security fails */}
        <div className="mt-16 bg-slate-900/30 border border-slate-800 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-white mb-6 text-center">Why Traditional Security Fails</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { label: 'Post-Incident Only', desc: 'Logs attacks after damage is done' },
              { label: 'Output-Focused', desc: 'Cannot analyze intent or decision process' },
              { label: 'Cannot Scale', desc: 'Real-time agent networks overwhelm static rules' },
            ].map((item) => (
              <div key={item.label} className="text-center p-4">
                <div className="text-red-400 font-semibold mb-2 flex items-center justify-center gap-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full" />
                  {item.label}
                </div>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
