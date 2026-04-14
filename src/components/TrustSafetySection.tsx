import { Eye, UserCheck, FileText, ShieldOff } from 'lucide-react';

const trustPrinciples = [
  {
    icon: ShieldOff,
    title: 'No Over-Blocking',
    description: 'Uses soft quarantine instead of hard shutdowns. Safe agents continue operating normally while threats are contained.',
  },
  {
    icon: UserCheck,
    title: 'Human-in-the-Loop',
    description: 'Human override is always supported. Security decisions can be reviewed and modified by authorized personnel.',
  },
  {
    icon: Eye,
    title: 'Transparent Decisions',
    description: 'All risk scores and security decisions are visible and explainable. No black box security.',
  },
  {
    icon: FileText,
    title: 'Cryptographic Audit',
    description: 'Hash-chained logs provide tamper-proof records that can be independently verified for compliance.',
  },
];

export function TrustSafetySection() {
  return (
    <section id="trust" className="py-24 bg-slate-950 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <Eye className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-400 font-medium">Trust & Safety</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Security Without{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Compromise
              </span>
            </h2>
            <p className="text-lg text-slate-400 mb-8">
              AEGIS is designed to protect without disrupting. We believe security should 
              enhance your agents' capabilities, not limit them.
            </p>

            <div className="space-y-6">
              {trustPrinciples.map((principle) => (
                <div key={principle.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <principle.icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{principle.title}</h3>
                    <p className="text-slate-400 text-sm">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Visual */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-3xl blur-3xl" />
            <div className="relative bg-slate-900/70 border border-slate-800 rounded-3xl p-8">
              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-white mb-2">AEGIS Principles</h3>
                <p className="text-slate-400 text-sm">Built on transparency and control</p>
              </div>

              <div className="space-y-4">
                {[
                  { label: 'Does not modify agent logic', desc: 'Acts as middleware only' },
                  { label: 'Transparent decision-making', desc: 'Visible risk scores always' },
                  { label: 'Cryptographically verifiable', desc: 'Audit logs you can trust' },
                  { label: 'Zero false shutdowns', desc: 'Soft quarantine approach' },
                  { label: 'Human override supported', desc: 'You maintain control' },
                ].map((item, index) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-white font-medium">{item.label}</div>
                      <div className="text-slate-400 text-sm">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
