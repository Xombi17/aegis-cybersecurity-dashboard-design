import { ShieldCheck, Layers, Scale } from 'lucide-react';

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Prevents AI System Compromise',
    description: 'Stop prompt injection, behavioral drift, and adversarial manipulation before they can affect your agents.',
    stats: '99.9% detection rate',
  },
  {
    icon: Layers,
    title: 'Stops Cascading Failures',
    description: 'Quarantine compromised agents instantly, preventing attacks from spreading through your agent network.',
    stats: '0ms propagation',
  },
  {
    icon: Scale,
    title: 'Enables Safe Autonomy at Scale',
    description: 'Deploy thousands of autonomous agents with confidence, knowing AEGIS maintains security boundaries.',
    stats: '∞ scalable',
  },
];

export function WhyItMattersSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-emerald-500/5" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              AEGIS
            </span>{' '}
            Matters
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            As autonomous agents become more powerful, security becomes more critical. 
            AEGIS is the foundation for safe, scalable AI systems.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-slate-900/70 border border-slate-800 rounded-3xl p-8 h-full hover:border-cyan-500/30 transition-all">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500 mb-6 shadow-lg shadow-cyan-500/20">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-6">{benefit.description}</p>
                
                <div className="pt-4 border-t border-slate-800">
                  <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                    {benefit.stats}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
