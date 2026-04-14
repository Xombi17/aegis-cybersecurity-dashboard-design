import { ArrowRight, Shield, CheckCircle, Cpu, Cog } from 'lucide-react';
import { useState, useEffect } from 'react';

export function SolutionSection() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    { label: 'Input', icon: '📥', color: 'blue' },
    { label: 'AEGIS Scan', icon: '🛡️', color: 'cyan' },
    { label: 'Agent Process', icon: '🤖', color: 'purple' },
    { label: 'Validate Action', icon: '✓', color: 'cyan' },
    { label: 'Execute/Block', icon: '⚡', color: 'green' },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-30" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400 font-medium">The Solution</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            AEGIS: Runtime{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Integrity Firewall
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            AEGIS acts as a security layer inside the agent decision loop, analyzing every input, 
            monitoring behavior, and validating intent before allowing execution.
          </p>
        </div>

        {/* Animated Flow Diagram */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 md:p-12 mb-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
            {steps.map((step, index) => (
              <div key={step.label} className="flex items-center gap-2 md:gap-4">
                <div
                  className={`relative flex flex-col items-center transition-all duration-500 ${
                    activeStep === index ? 'scale-110' : 'scale-100 opacity-60'
                  }`}
                >
                  <div
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-2xl md:text-3xl transition-all duration-500 ${
                      activeStep === index
                        ? 'bg-gradient-to-br from-cyan-500 to-emerald-500 shadow-lg shadow-cyan-500/30'
                        : 'bg-slate-800 border border-slate-700'
                    }`}
                  >
                    {step.icon}
                  </div>
                  <span className={`mt-3 text-sm font-medium ${activeStep === index ? 'text-cyan-400' : 'text-slate-500'}`}>
                    {step.label}
                  </span>
                  {activeStep === index && (
                    <div className="absolute -inset-2 bg-cyan-500/20 rounded-3xl blur-xl -z-10" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className={`w-6 h-6 hidden md:block transition-colors ${activeStep === index ? 'text-cyan-400' : 'text-slate-700'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Flow description */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-slate-800/50 rounded-xl border border-slate-700">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span className="text-slate-300">
                {activeStep === 0 && 'Input enters the system from external sources'}
                {activeStep === 1 && 'AEGIS scans and scores risk in real-time (<100ms)'}
                {activeStep === 2 && 'Agent processes validated input safely'}
                {activeStep === 3 && 'Action validated against security policies'}
                {activeStep === 4 && 'Safe actions execute; unsafe actions blocked'}
              </span>
            </div>
          </div>
        </div>

        {/* Key capabilities */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Cpu,
              title: 'Real-time Analysis',
              description: 'Every input analyzed before reaching the agent. No blind spots.',
            },
            {
              icon: Cog,
              title: 'Behavioral Monitoring',
              description: 'Continuous agent fingerprinting detects drift and anomalies.',
            },
            {
              icon: CheckCircle,
              title: 'Pre-Execution Validation',
              description: 'Actions verified against intent before they can execute.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/30 transition-all group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 mb-4 group-hover:bg-cyan-500/20 transition-colors">
                <item.icon className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
