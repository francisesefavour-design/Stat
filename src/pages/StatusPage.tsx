import { ArrowLeft, TrendingUp, Users, Target, AlertCircle, CheckCircle, Lock } from 'lucide-react';
import type { ProjectLevel } from '../App';

interface StatusPageProps {
  projectLevels: ProjectLevel[];
  onBack: () => void;
}

export function StatusPage({ projectLevels, onBack }: StatusPageProps) {
  const stats = {
    totalMembers: 40,
    activeMembers: 24,
    completedLevels: 3,
    totalChallenges: 78,
  };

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
            Project Status
          </h1>
          <div className="w-10" />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-6 px-4">
        {/* Overall Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="glass-card-strong p-4 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <span className="text-2xl font-bold text-white">{stats.totalMembers}</span>
                <p className="text-xs text-cyan-400/60">Total Members</p>
              </div>
            </div>
          </div>
          <div className="glass-card-strong p-4 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <span className="text-2xl font-bold text-white">{stats.activeMembers}</span>
                <p className="text-xs text-cyan-400/60">Active Now</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="glass-card p-6 rounded-xl mb-6">
          <h2 className="text-lg font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Overall Progress
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400/60">Project Completion</span>
                <span className="text-cyan-400">60%</span>
              </div>
              <div className="h-3 bg-cyan-900/30 rounded-full overflow-hidden">
                <div className="h-full w-3/5 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400/60">Member Engagement</span>
                <span className="text-cyan-400">85%</span>
              </div>
              <div className="h-3 bg-cyan-900/30 rounded-full overflow-hidden">
                <div className="h-full w-[85%] bg-gradient-to-r from-green-400 to-cyan-400 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Level Details */}
        <h2 className="text-lg font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          Level Statistics
        </h2>
        <div className="space-y-4">
          {projectLevels.map((level) => (
            <div key={level.id} className="glass-card p-4 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img 
                    src={`/images/project-levels/level-${level.id}-${level.name.toLowerCase().replace(' ', '-')}.jpg`}
                    alt={level.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-white">{level.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      level.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                      level.status === 'in-progress' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {level.status === 'completed' ? 'Completed' : level.status === 'in-progress' ? 'In Progress' : 'Locked'}
                    </span>
                  </div>
                </div>
                {level.status === 'locked' && <Lock className="w-5 h-5 text-gray-500" />}
              </div>

              {level.status !== 'locked' && (
                <div className="grid grid-cols-2 gap-3">
                  {level.attendance > 0 && (
                    <div className="bg-black/30 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-cyan-400/60 text-xs mb-1">
                        <Users className="w-4 h-4" />
                        Attendance
                      </div>
                      <span className="text-lg font-semibold text-white">{level.attendance}</span>
                    </div>
                  )}
                  {level.accuracy > 0 && (
                    <div className="bg-black/30 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-cyan-400/60 text-xs mb-1">
                        <Target className="w-4 h-4" />
                        Accuracy
                      </div>
                      <span className="text-lg font-semibold text-white">{level.accuracy}%</span>
                    </div>
                  )}
                  {level.smoothProcess > 0 && (
                    <div className="bg-black/30 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-cyan-400/60 text-xs mb-1">
                        <TrendingUp className="w-4 h-4" />
                        Smooth Process
                      </div>
                      <span className="text-lg font-semibold text-white">{level.smoothProcess}%</span>
                    </div>
                  )}
                  {level.errors > 0 && (
                    <div className="bg-black/30 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-red-400/60 text-xs mb-1">
                        <AlertCircle className="w-4 h-4" />
                        Errors
                      </div>
                      <span className="text-lg font-semibold text-red-400">{level.errors}</span>
                    </div>
                  )}
                  {level.challenges && (
                    <div className="bg-black/30 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-cyan-400/60 text-xs mb-1">
                        <CheckCircle className="w-4 h-4" />
                        Challenges
                      </div>
                      <span className="text-lg font-semibold text-white">{level.challenges}</span>
                    </div>
                  )}
                  {level.fastLearning && (
                    <div className="bg-black/30 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-cyan-400/60 text-xs mb-1">
                        <TrendingUp className="w-4 h-4" />
                        Fast Learning
                      </div>
                      <span className="text-lg font-semibold text-white">{level.fastLearning}%</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
