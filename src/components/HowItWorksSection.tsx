import { CheckCircle } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Input Enters System',
    description: 'External data, user prompts, or inter-agent messages arrive at the system boundary.',
    status: 'scan',
  },
  {
    number: '02',
    title: 'AEGIS Scans & Scores',
    description: 'Real-time threat analysis evaluates content for injection patterns, anomalies, and risk indicators.',
    status: 'analyze',
  },
  {
    number: '03',
    title: 'Agent Processes Input',
    description: 'Validated inputs reach the agent while AEGIS maintains behavioral monitoring.',
    status: 'process',
  },
  {
    number: '04',
    title: 'Action Validated',
    description: 'Before execution, every action is checked against security policies and intent verification.',
    status: 'validate',
  },
  {
    number: '05',
    title: 'Execute or Block',
    description: 'Safe actions proceed normally. Unsafe actions are blocked and logged, with optional agent quarantine.',
    status: 'execute',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-700 to-transparent" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <CheckCircle className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-400 font-medium">Step by Step</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              AEGIS
            </span>{' '}
            Works
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A streamlined five-step process that provides complete protection 
            without adding latency or complexity to your agent workflows.
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`flex items-start gap-6 ${index % 2 === 0 ? '' : 'flex-row-reverse text-right'}`}
            >
              <div className={`flex-1 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                <div className={`bg-slate-900/70 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/30 transition-all ${index % 2 === 0 ? '' : ''}`}>
                  <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? '' : 'flex-row-reverse'}`}>
                    <span className="text-4xl font-bold bg-gradient-to-r from-cyan-500 to-emerald-500 bg-clip-text text-transparent">
                      {step.number}
                    </span>
                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  </div>
                  <p className="text-slate-400 leading-relaxed">{step.description}</p>
                </div>
              </div>

              {/* Center dot */}
              <div className="relative flex-shrink-0">
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 shadow-lg shadow-cyan-500/30" />
                {index < steps.length - 1 && (
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-0.5 h-24 bg-gradient-to-b from-cyan-500/50 to-transparent" />
                )}
              </div>

              <div className="flex-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
