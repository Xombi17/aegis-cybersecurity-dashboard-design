import { useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LiveDashboard } from './components/LiveDashboard';
import { WhyItMattersSection } from './components/WhyItMattersSection';
import { TrustSafetySection } from './components/TrustSafetySection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { useSimulation } from './hooks/useSimulation';

export default function App() {
  const demoRef = useRef<HTMLDivElement>(null);
  const {
    agents,
    logs,
    auditBlocks,
    metrics,
    isRunning,
    setIsRunning,
    triggerAttack,
    attackInProgress,
  } = useSimulation();

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar onLaunchDemo={scrollToDemo} />
      <HeroSection onLaunchDemo={scrollToDemo} />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <HowItWorksSection />
      <div ref={demoRef}>
        <LiveDashboard
          agents={agents}
          logs={logs}
          auditBlocks={auditBlocks}
          metrics={metrics}
          isRunning={isRunning}
          setIsRunning={setIsRunning}
          onTriggerAttack={triggerAttack}
          attackInProgress={attackInProgress}
        />
      </div>
      <WhyItMattersSection />
      <TrustSafetySection />
      <CTASection onLaunchDemo={scrollToDemo} />
      <Footer />
    </div>
  );
}
