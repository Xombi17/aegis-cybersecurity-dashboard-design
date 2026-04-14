import { Play, Eye, FileSearch, Shield, ArrowRight } from 'lucide-react';

interface CTASectionProps {
  onLaunchDemo: () => void;
}

export function CTASection({ onLaunchDemo }: CTASectionProps) {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Secure Your{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Agent Infrastructure
            </span>
            ?
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            See AEGIS in action and discover how runtime integrity protection 
            can transform your autonomous agent security posture.
          </p>
        </div>

        {/* CTA Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <button
            onClick={onLaunchDemo}
            className="group relative bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-2xl p-6 text-left hover:scale-105 transition-transform"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-emerald-400 rounded-2xl blur opacity-50 group-hover:opacity-75 transition-opacity" />
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                <Play className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Run Simulation</h3>
              <p className="text-cyan-100 text-sm">Launch the live demo and see AEGIS in action</p>
              <ArrowRight className="w-5 h-5 text-white mt-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          <button
            onClick={onLaunchDemo}
            className="group bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left hover:border-red-500/50 hover:bg-slate-800 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
              <Eye className="w-6 h-6 text-red-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">View Attack Scenario</h3>
            <p className="text-slate-400 text-sm">Watch AEGIS detect and block a live attack</p>
            <ArrowRight className="w-5 h-5 text-slate-400 mt-4 group-hover:translate-x-1 group-hover:text-red-400 transition-all" />
          </button>

          <button
            onClick={onLaunchDemo}
            className="group bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left hover:border-indigo-500/50 hover:bg-slate-800 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
              <FileSearch className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Explore Audit Logs</h3>
            <p className="text-slate-400 text-sm">Review tamper-proof cryptographic records</p>
            <ArrowRight className="w-5 h-5 text-slate-400 mt-4 group-hover:translate-x-1 group-hover:text-indigo-400 transition-all" />
          </button>
        </div>

        {/* Target Users */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8">
          <h3 className="text-lg font-bold text-white text-center mb-6">Built For</h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {[
              'AI Infrastructure Teams',
              'Security Researchers',
              'Autonomous Agent Developers',
              'Enterprise AI Deployments',
            ].map((user) => (
              <div
                key={user}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-700"
              >
                <Shield className="w-4 h-4 text-cyan-400" />
                <span className="text-slate-300 text-sm">{user}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
