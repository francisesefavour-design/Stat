import { useState, useEffect } from 'react';
import { Terminal, Cpu, Shield, Zap } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('');
  const [showGlitch, setShowGlitch] = useState(false);
  
  const fullText = 'BON TECH';
  const subText = 'Stats Record';
  
  useEffect(() => {
    // Typewriter effect for main text
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typeInterval);
      }
    }, 150);
    
    return () => clearInterval(typeInterval);
  }, []);
  
  useEffect(() => {
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 180);
    
    return () => clearInterval(progressInterval);
  }, [onComplete]);
  
  useEffect(() => {
    // Glitch effect
    const glitchInterval = setInterval(() => {
      setShowGlitch(true);
      setTimeout(() => setShowGlitch(false), 100);
    }, 3000);
    
    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('/images/splash/splash-bg.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
        
        {/* Animated grid */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0, 255, 255, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 255, 255, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
              animation: 'gridMove 20s linear infinite',
            }}
          />
        </div>
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        ))}
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Container */}
        <div className="relative mb-8">
          {/* Outer rotating ring */}
          <div className="absolute inset-0 w-48 h-48 -m-8">
            <svg className="w-full h-full animate-spin-slow" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(0, 255, 255, 0.2)"
                strokeWidth="0.5"
                strokeDasharray="5 5"
              />
            </svg>
          </div>
          
          {/* Inner rotating ring (reverse) */}
          <div className="absolute inset-0 w-40 h-40 -m-4">
            <svg className="w-full h-full animate-spin-slow" style={{ animationDirection: 'reverse' }} viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(0, 255, 255, 0.4)"
                strokeWidth="1"
                strokeDasharray="10 10"
              />
            </svg>
          </div>
          
          {/* Center Logo */}
          <div className="relative w-32 h-32 flex items-center justify-center">
            <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-xl animate-pulse" />
            <img 
              src="/images/logos/bontech-logo.jpg" 
              alt="BON TECH" 
              className={`w-24 h-24 rounded-full border-2 border-cyan-400/50 transition-all duration-100 ${showGlitch ? 'scale-105 skew-x-3' : ''}`}
            />
          </div>
          
          {/* Orbiting icons */}
          <div className="absolute inset-0 w-56 h-56 -m-12 animate-spin-slow" style={{ animationDuration: '8s' }}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2">
              <Terminal className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2">
              <Cpu className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="absolute left-0 top-1/2 -translate-x-2 -translate-y-1/2">
              <Shield className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="absolute right-0 top-1/2 translate-x-2 -translate-y-1/2">
              <Zap className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
        </div>
        
        {/* Title */}
        <h1 
          className={`text-6xl md:text-8xl font-bold tracking-wider mb-2 ${showGlitch ? 'text-red-400 skew-x-6' : 'neon-text-strong'}`}
          style={{ fontFamily: 'Orbitron, sans-serif' }}
        >
          {text}
          <span className="animate-pulse">|</span>
        </h1>
        
        {/* Subtitle */}
        <p 
          className="text-xl md:text-2xl text-cyan-300/80 tracking-[0.3em] mb-12"
          style={{ fontFamily: 'Orbitron, sans-serif' }}
        >
          {subText}
        </p>
        
        {/* Progress Bar */}
        <div className="w-80 md:w-96">
          <div className="flex justify-between text-xs text-cyan-400/60 mb-2">
            <span>INITIALIZING</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 bg-cyan-900/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            >
              <div className="h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
            </div>
          </div>
          
          {/* Status Messages */}
          <div className="mt-4 text-center">
            <p className="text-xs text-cyan-500/60 font-mono">
              {progress < 30 && '> Loading system modules...'}
              {progress >= 30 && progress < 60 && '> Establishing secure connection...'}
              {progress >= 60 && progress < 90 && '> Verifying credentials...'}
              {progress >= 90 && '> System ready...'}
            </p>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute bottom-8 left-8 text-xs text-cyan-500/40 font-mono">
          <p>v2.0.25</p>
          <p>BUILD ON-TECH</p>
        </div>
        
        <div className="absolute bottom-8 right-8 text-xs text-cyan-500/40 font-mono text-right">
          <p>SECURE CONNECTION</p>
          <p>ENCRYPTED</p>
        </div>
      </div>
      
      <style>{`
        @keyframes gridMove {
          0% { transform: perspective(500px) rotateX(60deg) translateY(0); }
          100% { transform: perspective(500px) rotateX(60deg) translateY(50px); }
        }
      `}</style>
    </div>
  );
}
