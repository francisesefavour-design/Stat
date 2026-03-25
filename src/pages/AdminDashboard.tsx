import { useState } from 'react';
import { ArrowLeft, Users, TrendingUp, Lock, Unlock, Edit2, Save, CheckCircle, XCircle, AlertTriangle, Wallet, Copy, Check } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Member, ProjectLevel } from '../App';
import { adminWalletStore } from './BindingPage';

interface AdminDashboardProps {
  members: Member[];
  projectLevels: ProjectLevel[];
  onBack: () => void;
}

export function AdminDashboard({ members: initialMembers, projectLevels: initialLevels, onBack }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('members');
  const [levels, setLevels] = useState(initialLevels);
  const [members, setMembers] = useState(initialMembers);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [editLevel, setEditLevel] = useState<ProjectLevel | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [showMemberEdit, setShowMemberEdit] = useState(false);
  const [editMemberData, setEditMemberData] = useState<Partial<Member>>({});

  const handleUnlockLevel = (levelId: number) => {
    setLevels(levels.map(l => 
      l.id === levelId ? { ...l, status: 'in-progress' as const } : l
    ));
  };

  const handleLockLevel = (levelId: number) => {
    setLevels(levels.map(l => 
      l.id === levelId ? { ...l, status: 'locked' as const } : l
    ));
  };

  const handleUpdateLevel = () => {
    if (editLevel) {
      setLevels(levels.map(l => l.id === editLevel.id ? editLevel : l));
      setEditLevel(null);
    }
  };

  const handleUpdateMember = () => {
    if (selectedMember && editMemberData) {
      setMembers(members.map(m => m.id === selectedMember.id ? { ...m, ...editMemberData } as Member : m));
      setShowMemberEdit(false);
      setSelectedMember(null);
      setEditMemberData({});
    }
  };

  const handleVerifyMember = (memberId: string) => {
    setMembers(members.map(m => m.id === memberId ? { ...m, isVerified: true } : m));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const stats = {
    totalMembers: members.length,
    verifiedMembers: members.filter(m => m.isVerified).length,
    pendingMembers: members.filter(m => !m.isVerified).length,
    activeLevels: levels.filter(l => l.status !== 'locked').length,
    totalWallets: adminWalletStore.reduce((acc, u) => acc + u.wallets.length, 0),
  };

  return (
    <div className="min-h-screen bg-[#05080f]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-xl border-b border-red-500/20">
        <div className="flex items-center justify-between h-16 px-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-lg hover:bg-cyan-500/10 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-cyan-400" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <h1 className="text-lg font-bold text-red-400" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Admin Panel
            </h1>
          </div>
          <div className="w-10" />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-6 px-4">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
          {[
            { label: 'Total Members', value: stats.totalMembers, icon: Users, color: 'cyan' },
            { label: 'Verified', value: stats.verifiedMembers, icon: CheckCircle, color: 'green' },
            { label: 'Pending', value: stats.pendingMembers, icon: AlertTriangle, color: 'yellow' },
            { label: 'Active Levels', value: stats.activeLevels, icon: TrendingUp, color: 'blue' },
            { label: 'Total Wallets', value: stats.totalWallets, icon: Wallet, color: 'purple' },
          ].map((stat, index) => (
            <div key={index} className="glass-card-strong p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-${stat.color}-500/20 flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}-400`} />
                </div>
                <div>
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                  <p className="text-xs text-cyan-400/60">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full bg-black/50 border border-red-500/20 rounded-xl p-1 mb-6">
            <TabsTrigger 
              value="members"
              className="flex-1 data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 rounded-lg"
            >
              <Users className="w-4 h-4 mr-2" />
              Members
            </TabsTrigger>
            <TabsTrigger 
              value="levels"
              className="flex-1 data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 rounded-lg"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Levels
            </TabsTrigger>
            <TabsTrigger 
              value="wallets"
              className="flex-1 data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 rounded-lg"
            >
              <Wallet className="w-4 h-4 mr-2" />
              Wallets
            </TabsTrigger>
          </TabsList>

          {/* Members Tab */}
          <TabsContent value="members" className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Member Management
            </h2>
            <div className="space-y-3">
              {members.map((member) => (
                <div key={member.id} className="glass-card p-4 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img src={member.avatar} alt={member.username} className="w-12 h-12 rounded-lg" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white">{member.username}</span>
                          {member.isVerified ? (
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          ) : (
                            <XCircle className="w-4 h-4 text-yellow-400" />
                          )}
                        </div>
                        <span className="text-xs text-cyan-400/60">{member.hackerId}</span>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-20 bg-cyan-900/30 rounded-full h-1.5">
                            <div 
                              className="bg-gradient-to-r from-cyan-400 to-blue-400 h-full rounded-full"
                              style={{ width: `${member.progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-cyan-400">{member.progress}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => {
                          setSelectedMember(member);
                          setEditMemberData(member);
                          setShowMemberEdit(true);
                        }}
                        className="p-2 rounded-lg hover:bg-cyan-500/20 text-cyan-400"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      {!member.isVerified && (
                        <button 
                          onClick={() => handleVerifyMember(member.id)}
                          className="px-3 py-1 rounded-lg bg-green-500/20 text-green-400 text-sm hover:bg-green-500/30"
                        >
                          Verify
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Levels Tab */}
          <TabsContent value="levels" className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Level Management
            </h2>
            <div className="space-y-3">
              {levels.map((level) => (
                <div key={level.id} className="glass-card p-4 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img 
                        src={`/images/project-levels/level-${level.id}-${level.name.toLowerCase()}.jpg`}
                        alt={level.name}
                        className="w-16 h-16 rounded-lg object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/project-levels/level-1-briefing.jpg';
                        }}
                      />
                      <div>
                        <h3 className="font-semibold text-white">{level.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          level.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                          level.status === 'in-progress' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {level.status}
                        </span>
                        {level.attendance > 0 && (
                          <p className="text-xs text-cyan-400/60 mt-1">
                            {level.attendance} members | {level.accuracy}% accuracy
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setEditLevel(level)}
                        className="p-2 rounded-lg hover:bg-cyan-500/20 text-cyan-400"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      {level.status === 'locked' ? (
                        <button 
                          onClick={() => handleUnlockLevel(level.id)}
                          className="p-2 rounded-lg hover:bg-green-500/20 text-green-400"
                        >
                          <Unlock className="w-4 h-4" />
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleLockLevel(level.id)}
                          className="p-2 rounded-lg hover:bg-red-500/20 text-red-400"
                        >
                          <Lock className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Wallets Tab */}
          <TabsContent value="wallets" className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              User Wallet Addresses
            </h2>
            {adminWalletStore.length === 0 ? (
              <div className="glass-card p-8 rounded-xl text-center">
                <Wallet className="w-12 h-12 text-cyan-400/40 mx-auto mb-4" />
                <p className="text-cyan-400/60">No wallets bound yet</p>
                <p className="text-sm text-cyan-400/40 mt-1">Users will appear here when they bind wallets</p>
              </div>
            ) : (
              <div className="space-y-4">
                {adminWalletStore.map((userData) => (
                  <div key={userData.userId} className="glass-card p-4 rounded-xl">
                    <div className="flex items-center gap-3 mb-4 pb-3 border-b border-cyan-500/20">
                      <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                        <Users className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{userData.username}</h3>
                        <p className="text-xs text-cyan-400/60">{userData.wallets.length} wallet(s) bound</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {userData.wallets.map((wallet) => (
                        <div key={wallet.id} className="flex items-center gap-3 bg-black/30 rounded-lg p-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold ${
                            wallet.type === 'SOL' ? 'bg-gradient-to-br from-purple-500 to-blue-500' :
                            wallet.type === 'BNB' ? 'bg-gradient-to-br from-yellow-500 to-orange-500' :
                            'bg-gradient-to-br from-blue-500 to-cyan-500'
                          }`}>
                            {wallet.type === 'SOL' ? '◎' : wallet.type === 'BNB' ? '⬡' : '△'}
                          </div>
                          <code className="flex-1 text-sm text-cyan-400/80 truncate">{wallet.address}</code>
                          <button
                            onClick={() => copyToClipboard(wallet.address, wallet.id)}
                            className="p-2 rounded-lg hover:bg-cyan-500/20 text-cyan-400 transition-colors"
                          >
                            {copied === wallet.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Edit Member Dialog */}
      {showMemberEdit && selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80" onClick={() => setShowMemberEdit(false)} />
          <div className="relative w-full max-w-md glass-card-strong rounded-2xl border border-cyan-500/20 p-6">
            <h2 className="text-xl font-bold text-white mb-4">Edit Member</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-cyan-400/80 mb-2">Progress (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={editMemberData.progress || 0}
                  onChange={(e) => setEditMemberData({ ...editMemberData, progress: parseInt(e.target.value) || 0 })}
                  className="w-full cyber-input"
                />
              </div>
              <div>
                <label className="block text-sm text-cyan-400/80 mb-2">Behavior</label>
                <input
                  type="text"
                  value={editMemberData.behavior || ''}
                  onChange={(e) => setEditMemberData({ ...editMemberData, behavior: e.target.value })}
                  className="w-full cyber-input"
                />
              </div>
              <div>
                <label className="block text-sm text-cyan-400/80 mb-2">Activeness</label>
                <input
                  type="text"
                  value={editMemberData.activeness || ''}
                  onChange={(e) => setEditMemberData({ ...editMemberData, activeness: e.target.value })}
                  className="w-full cyber-input"
                />
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={handleUpdateMember}
                  className="flex-1 glow-button text-cyan-100 py-3 rounded-lg flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
                <button 
                  onClick={() => setShowMemberEdit(false)}
                  className="px-4 py-3 rounded-lg border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Level Dialog */}
      {editLevel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80" onClick={() => setEditLevel(null)} />
          <div className="relative w-full max-w-md glass-card-strong rounded-2xl border border-cyan-500/20 p-6">
            <h2 className="text-xl font-bold text-white mb-4">Edit Level Stats</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-cyan-400/80 mb-2">Attendance</label>
                  <input
                    type="number"
                    value={editLevel.attendance}
                    onChange={(e) => setEditLevel({ ...editLevel, attendance: parseInt(e.target.value) || 0 })}
                    className="w-full cyber-input"
                  />
                </div>
                <div>
                  <label className="block text-sm text-cyan-400/80 mb-2">Accuracy (%)</label>
                  <input
                    type="number"
                    value={editLevel.accuracy}
                    onChange={(e) => setEditLevel({ ...editLevel, accuracy: parseInt(e.target.value) || 0 })}
                    className="w-full cyber-input"
                  />
                </div>
                <div>
                  <label className="block text-sm text-cyan-400/80 mb-2">Errors</label>
                  <input
                    type="number"
                    value={editLevel.errors}
                    onChange={(e) => setEditLevel({ ...editLevel, errors: parseInt(e.target.value) || 0 })}
                    className="w-full cyber-input"
                  />
                </div>
                <div>
                  <label className="block text-sm text-cyan-400/80 mb-2">Smooth Process (%)</label>
                  <input
                    type="number"
                    value={editLevel.smoothProcess}
                    onChange={(e) => setEditLevel({ ...editLevel, smoothProcess: parseInt(e.target.value) || 0 })}
                    className="w-full cyber-input"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={handleUpdateLevel}
                  className="flex-1 glow-button text-cyan-100 py-3 rounded-lg flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Update Level
                </button>
                <button 
                  onClick={() => setEditLevel(null)}
                  className="px-4 py-3 rounded-lg border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
