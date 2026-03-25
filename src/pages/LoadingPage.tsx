import { useState, useEffect } from 'react';
import { Terminal, Cpu, Database, Wallet, Check, Loader2 } from 'lucide-react';

interface LoadingPageProps {
  onComplete: () => void;
}

export function LoadingPage({ onComplete }: LoadingPageProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const steps = [
    { icon: Terminal, text: 'Installing particles...', duration: 20000 },
    { icon: Cpu, text: 'Exporting actions...', duration: 20000 },
    { icon: Database, text: 'Verifying database...', duration: 20000 },
    { icon: Wallet, text: 'Verifying wallet addresses...', duration: 20000 },
    { icon: Check, text: 'Finalizing setup...', duration: 20000 },
  ];

  const logMessages = [
    '> Initializing system core...',
    '> Loading encryption modules...',
    '> Establishing secure handshake...',
    '> Verifying node connections...',
    '> Synchronizing blockchain data...',
    '> Loading wallet protocols...',
    '> Configuring security parameters...',
    '> Optimizing performance...',
    '> Checking network latency...',
    '> Validating credentials...',
    '> Setting up user environment...',
    '> Loading dashboard components...',
    '> Finalizing configuration...',
  ];

  useEffect(() => {
    // Progress animation (3 minutes = 180 seconds)
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return prev + (100 / 180); // 100% over 180 seconds
      });
    }, 1000);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  useEffect(() => {
    // Update current step based on progress
    const stepIndex = Math.floor((progress / 100) * steps.length);
    setCurrentStep(Math.min(stepIndex, steps.length - 1));
  }, [progress]);

  useEffect(() => {
    // Add logs periodically
    const logInterval = setInterval(() => {
      setLogs(prev => {
        const newLog = logMessages[Math.floor(Math.random() * logMessages.length)];
        const updated = [...prev, newLog];
        return updated.slice(-8); // Keep only last 8 logs
      });
    }, 3000);

    return () => clearInterval(logInterval);
  }, []);

  const CurrentIcon = steps[currentStep]?.icon || Loader2;

  return (
    <div className="min-h-screen bg-[#05080f] flex flex-col items-center justify-center p-4">
      {/* Background */}
      <div className="fixed inset-0">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('/images/splash/splash-bg.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-[#05080f]" />
        
        {/* Animated grid */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0, 255, 255, 0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 255, 255, 0.5) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-2xl w-full">
        {/* Logo Animation */}
        <div className="relative mb-12">
          {/* Outer rotating rings */}
          <div className="absolute inset-0 w-48 h-48 -m-8">
            <svg className="w-full h-full animate-spin-slow" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(0, 255, 255, 0.3)"
                strokeWidth="0.5"
                strokeDasharray="10 5"
              />
            </svg>
          </div>
          
          <div className="absolute inset-0 w-40 h-40 -m-4">
            <svg 
              className="w-full h-full animate-spin-slow" 
              style={{ animationDirection: 'reverse', animationDuration: '2s' }} 
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(0, 255, 255, 0.5)"
                strokeWidth="1"
                strokeDasharray="20 10"
              />
            </svg>
          </div>

          {/* Progress Ring */}
          <div className="absolute inset-0 w-56 h-56 -m-12">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(0, 255, 255, 0.1)"
                strokeWidth="3"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 45}`}
                strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                className="transition-all duration-1000"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00ffff" />
                  <stop offset="100%" stopColor="#0080ff" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          
          {/* Center Logo */}
          <div className="relative w-32 h-32 flex items-center justify-center">
            <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-2xl animate-pulse" />
            <img 
              src="/images/logos/b-laptop-loading.jpg" 
              alt="Loading" 
              className="w-28 h-28 rounded-full border-2 border-cyan-400/50"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-white drop-shadow-lg">
                {Math.round(progress)}%
              </span>
            </div>
          </div>
        </div>

        {/* Current Step */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CurrentIcon className="w-6 h-6 text-cyan-400 animate-spin" />
            <span className="text-xl text-cyan-300 font-semibold">
              {steps[currentStep]?.text || 'Processing...'}
            </span>
          </div>
          
          {/* Step Indicators */}
          <div className="flex justify-center gap-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index < currentStep ? 'bg-green-400 w-6' : 
                  index === currentStep ? 'bg-cyan-400 animate-pulse' : 'bg-cyan-900'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Terminal Logs */}
        <div className="w-full glass-card p-4 rounded-lg font-mono text-sm">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-cyan-500/20">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400/60">System Log</span>
          </div>
          <div className="space-y-1 h-32 overflow-hidden">
            {logs.map((log, index) => (
              <p key={index} className="text-cyan-300/80 text-xs">
                {log}
              </p>
            ))}
            <p className="text-cyan-400/40 text-xs animate-pulse">_</p>
          </div>
        </div>

        {/* Estimated Time */}
        <div className="mt-6 text-center">
          <p className="text-cyan-400/40 text-sm">
            Estimated time remaining: {Math.ceil((100 - progress) / 100 * 3)} minutes
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-8 left-8 text-xs text-cyan-500/30 font-mono">
          <p>BON TECH v2.0</p>
          <p>Build ON-Tech</p>
        </div>
        
        <div className="absolute bottom-8 right-8 text-xs text-cyan-500/30 font-mono text-right">
          <p>SECURE CONNECTION</p>
          <p>TLS 1.3</p>
        </div>
      </div>
    </div>
  );
}
