import { useState, useEffect } from 'react';
import { Shield, Lock, Zap, Globe, ChevronRight, Users, Award, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PublicIndexProps {
  onSignup: () => void;
  onLogin: () => void;
}

export function PublicIndex({ onSignup, onLogin }: PublicIndexProps) {
  const [scrollY, setScrollY] = useState(0);
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % 5);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const banners = [
    '/images/banners/banner-1.jpg',
    '/images/banners/banner-2.jpg',
    '/images/banners/banner-3.jpg',
    '/images/banners/banner-4.jpg',
    '/images/banners/banner-5.jpg',
  ];

  const features = [
    { icon: Shield, title: 'Advanced Security', desc: 'Military-grade encryption' },
    { icon: Lock, title: 'Secure Binding', desc: 'Multi-chain wallet support' },
    { icon: Zap, title: 'Lightning Fast', desc: 'Real-time processing' },
    { icon: Globe, title: 'Global Network', desc: 'Worldwide connectivity' },
  ];

  const stats = [
    { value: '40+', label: 'Active Members' },
    { value: '5', label: 'Project Levels' },
    { value: '3', label: 'Blockchains' },
    { value: '99.9%', label: 'Uptime' },
  ];

  return (
    <div className="min-h-screen bg-[#05080f]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/50 border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img src="/images/logos/bontech-logo.jpg" alt="BON TECH" className="w-10 h-10 rounded-full" />
              <span className="text-xl font-bold neon-text" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                BON TECH
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                onClick={onLogin}
                className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
              >
                Login
              </Button>
              <Button 
                onClick={onSignup}
                className="glow-button text-cyan-100"
              >
                Join Now
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: `url('/images/splash/splash-bg.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transform: `translateY(${scrollY * 0.5}px)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-[#05080f]" />
          
          {/* Animated particles */}
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-0.5 bg-cyan-400 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                opacity: Math.random() * 0.6 + 0.2,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-cyan-300">System Operational</span>
          </div>
          
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            <span className="neon-text-strong">BON</span>{' '}
            <span className="text-white">TECH</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-cyan-200/80 mb-4 tracking-widest">
            Stats Record
          </p>
          
          <p className="text-lg text-cyan-400/60 max-w-2xl mx-auto mb-12">
            Build ON-Tech - The ultimate technical membership platform for elite hackers and blockchain enthusiasts
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={onSignup}
              className="glow-button text-cyan-100 px-8 py-6 text-lg"
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={onLogin}
              className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg"
            >
              Member Login
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
            {stats.map((stat, index) => (
              <div key={index} className="glass-card p-6 rounded-xl">
                <div className="text-3xl md:text-4xl font-bold neon-text mb-2">{stat.value}</div>
                <div className="text-sm text-cyan-400/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <span className="gradient-text">Platform Features</span>
            </h2>
            <p className="text-cyan-400/60 max-w-2xl mx-auto">
              Advanced tools and features designed for the modern technical elite
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="glass-card p-8 rounded-2xl hover:border-cyan-400/50 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-cyan-400/60">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner Carousel */}
      <section className="py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden">
            {banners.map((banner, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentBanner ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img 
                  src={banner} 
                  alt={`Banner ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>
            ))}
            
            {/* Banner Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {banners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentBanner(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentBanner ? 'w-8 bg-cyan-400' : 'bg-cyan-400/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Levels Preview */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <span className="gradient-text">Project Levels</span>
            </h2>
            <p className="text-cyan-400/60 max-w-2xl mx-auto">
              Progress through our structured learning and development pathway
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: 'Briefing', status: 'completed', icon: Users },
              { name: 'Brute Force', status: 'completed', icon: Lock },
              { name: 'Cracking', status: 'completed', icon: Shield },
              { name: 'Attacking', status: 'locked', icon: Zap },
              { name: 'Debursement', status: 'locked', icon: TrendingUp },
            ].map((level, index) => (
              <div 
                key={index}
                className={`glass-card p-6 rounded-xl text-center ${
                  level.status === 'completed' ? 'border-green-500/30' : 
                  level.status === 'locked' ? 'border-gray-500/30 opacity-60' : 'border-cyan-500/30'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  level.status === 'completed' ? 'bg-green-500/20' : 
                  level.status === 'locked' ? 'bg-gray-500/20' : 'bg-cyan-500/20'
                }`}>
                  <level.icon className={`w-6 h-6 ${
                    level.status === 'completed' ? 'text-green-400' : 
                    level.status === 'locked' ? 'text-gray-400' : 'text-cyan-400'
                  }`} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{level.name}</h3>
                <span className={`text-xs ${
                  level.status === 'completed' ? 'text-green-400' : 
                  level.status === 'locked' ? 'text-gray-400' : 'text-cyan-400'
                }`}>
                  {level.status === 'completed' ? 'Completed' : level.status === 'locked' ? 'Locked' : 'In Progress'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card-strong p-12 rounded-3xl text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-500/10" />
            <div className="relative z-10">
              <Award className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Ready to Join the Elite?
              </h2>
              <p className="text-cyan-400/60 mb-8 max-w-xl mx-auto">
                Become part of BON TECH and unlock access to exclusive tools, projects, and a community of like-minded technical professionals.
              </p>
              <Button 
                size="lg"
                onClick={onSignup}
                className="glow-button text-cyan-100 px-10 py-6 text-lg"
              >
                Apply for Membership
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src="/images/logos/bontech-logo.jpg" alt="BON TECH" className="w-8 h-8 rounded-full" />
              <span className="text-lg font-bold text-cyan-400" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                BON TECH
              </span>
            </div>
            <div className="flex gap-8 text-sm text-cyan-400/60">
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Contact</a>
            </div>
            <p className="text-sm text-cyan-400/40">
              © 2025 BON TECH. Build ON-Tech.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
