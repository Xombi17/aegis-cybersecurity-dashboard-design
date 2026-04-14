import { useState, useEffect } from 'react';
import { Shield, Menu, X } from 'lucide-react';

interface NavbarProps {
  onLaunchDemo: () => void;
}

export function Navbar({ onLaunchDemo }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-lg border-b border-slate-800'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-cyan-500 to-emerald-500 p-1.5 rounded-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white">AEGIS</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-400 hover:text-white transition-colors text-sm">
              Features
            </a>
            <a href="#how-it-works" className="text-slate-400 hover:text-white transition-colors text-sm">
              How It Works
            </a>
            <a href="#live-demo" className="text-slate-400 hover:text-white transition-colors text-sm">
              Live Demo
            </a>
            <a href="#trust" className="text-slate-400 hover:text-white transition-colors text-sm">
              Trust & Safety
            </a>
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <button
              onClick={onLaunchDemo}
              className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-lg text-white text-sm font-semibold hover:scale-105 transition-transform"
            >
              Launch Demo
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-800">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-slate-400 hover:text-white transition-colors text-sm">
                Features
              </a>
              <a href="#how-it-works" className="text-slate-400 hover:text-white transition-colors text-sm">
                How It Works
              </a>
              <a href="#live-demo" className="text-slate-400 hover:text-white transition-colors text-sm">
                Live Demo
              </a>
              <a href="#trust" className="text-slate-400 hover:text-white transition-colors text-sm">
                Trust & Safety
              </a>
              <button
                onClick={onLaunchDemo}
                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-lg text-white text-sm font-semibold w-full"
              >
                Launch Demo
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
