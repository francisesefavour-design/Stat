import { useState } from 'react';
import { ArrowLeft, User, Lock, Mail, Bell, Shield, Save, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface SettingsPageProps {
  user: any;
  onUpdate: (user: any) => void;
  onBack: () => void;
}

export function SettingsPage({ user, onUpdate, onBack }: SettingsPageProps) {
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSave = () => {
    setSaved(true);
    onUpdate({ ...user, ...formData });
    setTimeout(() => setSaved(false), 2000);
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
            Settings
          </h1>
          <div className="w-10" />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-6 px-4 max-w-2xl mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full bg-black/50 border border-cyan-500/20 rounded-xl p-1 mb-6">
            <TabsTrigger 
              value="profile"
              className="flex-1 data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400 rounded-lg"
            >
              <User className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger 
              value="security"
              className="flex-1 data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400 rounded-lg"
            >
              <Lock className="w-4 h-4 mr-2" />
              Security
            </TabsTrigger>
            <TabsTrigger 
              value="notifications"
              className="flex-1 data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400 rounded-lg"
            >
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-4">
            <div className="glass-card-strong p-6 rounded-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <img 
                    src={user?.avatar || '/images/avatars/avatar-1.jpg'} 
                    alt="Profile" 
                    className="w-20 h-20 rounded-xl border-2 border-cyan-400/50"
                  />
                  <button className="absolute bottom-0 right-0 w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">
                    <User className="w-3 h-3 text-white" />
                  </button>
                </div>
                <div>
                  <h3 className="font-semibold text-white">{user?.username || 'Guest'}</h3>
                  <p className="text-sm text-cyan-400/60">{user?.hackerId || 'H-0000'}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-cyan-400/80 mb-2">Username</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-500/50" />
                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      className="w-full cyber-input pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-cyan-400/80 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-500/50" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full cyber-input pl-10"
                    />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-4">
            <div className="glass-card-strong p-6 rounded-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Change Password</h3>
                  <p className="text-sm text-cyan-400/60">Update your account password</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-cyan-400/80 mb-2">Current Password</label>
                  <input
                    type="password"
                    value={formData.currentPassword}
                    onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                    className="w-full cyber-input"
                    placeholder="Enter current password"
                  />
                </div>

                <div>
                  <label className="block text-sm text-cyan-400/80 mb-2">New Password</label>
                  <input
                    type="password"
                    value={formData.newPassword}
                    onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                    className="w-full cyber-input"
                    placeholder="Enter new password"
                  />
                </div>

                <div>
                  <label className="block text-sm text-cyan-400/80 mb-2">Confirm New Password</label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full cyber-input"
                    placeholder="Confirm new password"
                  />
                </div>
              </div>
            </div>

            <div className="glass-card p-4 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-cyan-400" />
                  <div>
                    <h4 className="font-semibold text-white">Two-Factor Authentication</h4>
                    <p className="text-sm text-cyan-400/60">Add an extra layer of security</p>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 text-sm">
                  Enable
                </button>
              </div>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-4">
            <div className="glass-card-strong p-6 rounded-xl">
              <h3 className="font-semibold text-white mb-4">Notification Preferences</h3>
              
              <div className="space-y-4">
                {[
                  { label: 'Email Notifications', desc: 'Receive updates via email' },
                  { label: 'Push Notifications', desc: 'Receive push notifications' },
                  { label: 'Chat Messages', desc: 'Notify on new messages' },
                  { label: 'Project Updates', desc: 'Notify on project progress' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-cyan-500/10 last:border-0">
                    <div>
                      <h4 className="text-white">{item.label}</h4>
                      <p className="text-sm text-cyan-400/60">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked={index < 2} />
                      <div className="w-11 h-6 bg-cyan-900/50 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Save Button */}
        <div className="mt-6">
          <Button 
            onClick={handleSave}
            className="w-full glow-button text-cyan-100 py-6"
          >
            {saved ? (
              <>
                <Check className="w-5 h-5 mr-2" />
                Saved Successfully
              </>
            ) : (
              <>
                <Save className="w-5 h-5 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </main>
    </div>
  );
}
