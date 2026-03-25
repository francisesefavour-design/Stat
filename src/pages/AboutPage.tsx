import { useState } from 'react';
import { ArrowLeft, Github, Star, Shield, Mail, ExternalLink, X, CheckCircle, Users, Target, Zap, Award, TrendingUp, Lock } from 'lucide-react';

interface AboutPageProps {
  onBack: () => void;
}

export function AboutPage({ onBack }: AboutPageProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  const team = [
    { 
      name: 'BON JAC', 
      role: 'CEO & Founder', 
      desc: 'Ethical hacker and programming specialist with expertise in cybersecurity and blockchain technology. The brain behind BON TECH operations and strategic direction.',
      badge: 'Leader'
    },
    { 
      name: 'Tam', 
      role: 'Founder & Creator', 
      desc: 'The visionary who organized and founded this organization on March 21st, 2025. Started the journey with the original concept and brought the team together.',
      badge: 'Founder'
    },
    { 
      name: 'Amos', 
      role: 'Backend Specialist & Sponsor', 
      desc: 'Project sponsor providing crucial resources and backend infrastructure support. Expert in system architecture and database optimization.',
      badge: 'Sponsor'
    },
    { 
      name: 'Progress (Pro FX)', 
      role: 'Assistant Administrator', 
      desc: 'Active and reliable assistant administrator who steps up when leadership is unavailable. Expert in financial systems and transaction processing.',
      badge: 'Admin'
    },
    { 
      name: 'Selerinto Cletus', 
      role: 'Backend Specialist', 
      desc: 'Expert in server architecture and database management. Handles core system operations and maintenance.',
      badge: 'Dev'
    },
    { 
      name: 'Sunday Essan', 
      role: 'Backend Specialist', 
      desc: 'Focuses on security protocols and encryption systems. Ensures all operations meet highest security standards.',
      badge: 'Security'
    },
  ];

  const milestones = [
    { date: 'March 21, 2025', event: 'Hacker HQ founded with 4 members', icon: Users },
    { date: 'March 23, 2025', event: 'First mnemonic phrase project attempted', icon: Target },
    { date: 'September 22, 2025', event: 'Rebranded as Cyber Wealth Hack', icon: Zap },
    { date: 'Present', event: 'BON TECH community with 24 active members', icon: Award },
  ];

  const aboutImages = [
    { src: '/images/about/team-1.jpg', title: 'Our Operations Center', desc: 'Where the magic happens' },
    { src: '/images/about/infrastructure.jpg', title: 'Server Infrastructure', desc: 'World-class data centers' },
    { src: '/images/about/blockchain.jpg', title: 'Blockchain Network', desc: 'Decentralized technology' },
    { src: '/images/about/security.jpg', title: 'Security First', desc: 'Enterprise-grade protection' },
    { src: '/images/about/vision.jpg', title: 'Future Vision', desc: 'Building tomorrow today' },
    { src: '/images/about/success.jpg', title: 'Team Success', desc: 'Celebrating achievements' },
  ];

  const values = [
    { icon: Shield, title: 'Security', desc: 'Uncompromising security standards' },
    { icon: Lock, title: 'Privacy', desc: 'Your data stays yours' },
    { icon: TrendingUp, title: 'Innovation', desc: 'Always pushing boundaries' },
    { icon: Users, title: 'Community', desc: 'Stronger together' },
  ];

  return (
    <div className="min-h-screen bg-[#05080f]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-xl border-b border-cyan-500/20">
        <div className="flex items-center justify-between h-16 px-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-lg hover:bg-cyan-500/10 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-cyan-400" />
          </button>
          <h1 className="text-lg font-bold neon-text" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            About BON TECH
          </h1>
          <div className="w-10" />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-6 px-4 max-w-4xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-12">
          <img 
            src="/images/logos/bontech-logo.jpg" 
            alt="BON TECH" 
            className="w-24 h-24 rounded-full mx-auto mb-6 border-2 border-cyan-400/50"
          />
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            <span className="gradient-text">Build ON-Tech</span>
          </h2>
          <p className="text-cyan-400/60 max-w-xl mx-auto">
            A technical membership community dedicated to advancing cybersecurity knowledge, 
            blockchain technology, and ethical hacking practices.
          </p>
        </div>

        {/* Image Gallery */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Inside BON TECH
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {aboutImages.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(img.src)}
                className="glass-card rounded-xl overflow-hidden hover:border-cyan-400/50 transition-all group"
              >
                <img src={img.src} alt={img.title} className="w-full h-32 object-cover group-hover:scale-110 transition-transform" />
                <div className="p-3">
                  <h4 className="text-sm font-semibold text-white">{img.title}</h4>
                  <p className="text-xs text-cyan-400/60">{img.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {values.map((value, index) => (
            <div key={index} className="glass-card p-4 rounded-xl text-center">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mx-auto mb-3">
                <value.icon className="w-6 h-6 text-cyan-400" />
              </div>
              <h4 className="font-semibold text-white mb-1">{value.title}</h4>
              <p className="text-xs text-cyan-400/60">{value.desc}</p>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="glass-card-strong p-6 rounded-2xl mb-8">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-cyan-400" />
            Our Story
          </h3>
          <div className="space-y-4 text-cyan-300/80">
            <p>
              The organization was founded as "Hacker HQ" on March 21st, 2025, starting with just 4 members: 
              Bon Jac (the author and brainstormer), Profx, James, and Timi. The original logo featured an "H" 
              representing the headquarters.
            </p>
            <p>
              The group initially focused on mnemonic phrase hacking systems, but after 2 days of development, 
              the project was shut down due to unsuccessful reach and limited working capabilities.
            </p>
            <p>
              Bon Jac took the initiative to reorganize the group with upgraded capabilities, forming 
              "Cyber Wealth Hack" under the BON-TECH (Build ON-Tech) community banner.
            </p>
            <p>
              On September 22, 2025, the group was reformed with approximately 40 members, working through 
              wallet address hacking and brute forcing systems using MOD and derivation techniques.
            </p>
            <p>
              Despite GitHub restrictions that reduced membership to 24 active members, the group successfully 
              executed a backend operation targeting a multi-signature account worth approximately $1 billion USD. 
              Although the multisig nature prevented fund transfer, the operation demonstrated the group's 
              exceptional capabilities.
            </p>
            <p>
              Today, BON TECH continues to function as one of the most skilled technical communities, 
              constantly evolving and adapting to new challenges in the cybersecurity landscape.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Our Journey
          </h3>
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
                    <milestone.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-gradient-to-b from-cyan-500/50 to-transparent mt-2" />
                  )}
                </div>
                <div className="pb-6">
                  <span className="text-sm text-cyan-400 font-semibold">{milestone.date}</span>
                  <p className="text-white mt-1">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Meet The Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {team.map((member, index) => (
              <div key={index} className="glass-card p-5 rounded-xl hover:border-cyan-400/30 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-white text-lg">{member.name}</h4>
                    <span className="text-sm text-cyan-400">{member.role}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    member.badge === 'Leader' ? 'bg-yellow-500/20 text-yellow-400' :
                    member.badge === 'Founder' ? 'bg-purple-500/20 text-purple-400' :
                    member.badge === 'Sponsor' ? 'bg-green-500/20 text-green-400' :
                    member.badge === 'Admin' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-cyan-500/20 text-cyan-400'
                  }`}>
                    {member.badge}
                  </span>
                </div>
                <p className="text-sm text-cyan-400/60">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { value: '24+', label: 'Active Members' },
            { value: '5', label: 'Project Levels' },
            { value: '$1B', label: 'Target Achievement' },
            { value: '99.9%', label: 'Uptime' },
          ].map((stat, index) => (
            <div key={index} className="glass-card-strong p-4 rounded-xl text-center">
              <div className="text-2xl font-bold neon-text mb-1">{stat.value}</div>
              <div className="text-xs text-cyan-400/60">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Partners */}
        <div className="glass-card p-6 rounded-xl mb-8">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-cyan-400" />
            Partners & Trust
          </h3>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-cyan-400/60 hover:text-cyan-400 transition-colors cursor-pointer">
              <Github className="w-6 h-6" />
              <span>GitHub</span>
            </div>
            <div className="flex items-center gap-2 text-cyan-400/60 hover:text-cyan-400 transition-colors cursor-pointer">
              <Star className="w-6 h-6" />
              <span>Trustpilot</span>
            </div>
            <div className="flex items-center gap-2 text-cyan-400/60 hover:text-cyan-400 transition-colors cursor-pointer">
              <Lock className="w-6 h-6" />
              <span>SSL Secured</span>
            </div>
          </div>
        </div>

        {/* Documentary Request */}
        <div className="glass-card-strong p-6 rounded-xl">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Mail className="w-5 h-5 text-cyan-400" />
            Request Full Documentary
          </h3>
          <p className="text-cyan-400/60 mb-4">
            Want to know the complete story? Submit your email to request access to our full documentary 
            detailing all operations, challenges, and victories.
          </p>
          
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <p className="text-green-400">Request submitted successfully!</p>
              <p className="text-sm text-cyan-400/60 mt-1">We'll contact you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 cyber-input"
                placeholder="Enter your email..."
              />
              <button type="submit" className="glow-button text-cyan-100 px-6 py-3 rounded-lg">
                Submit
              </button>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-cyan-400/40 text-sm">
          <p>© 2025 BON TECH. Build ON-Tech.</p>
          <div className="flex items-center justify-center gap-4 mt-2">
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
              GitHub <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </main>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90" onClick={() => setSelectedImage(null)} />
          <div className="relative max-w-4xl w-full">
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 p-2 rounded-lg hover:bg-cyan-500/20 text-cyan-400"
            >
              <X className="w-6 h-6" />
            </button>
            <img src={selectedImage} alt="" className="w-full rounded-xl" />
          </div>
        </div>
      )}
    </div>
  );
}
