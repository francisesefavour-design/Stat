import { useState } from 'react';
import { 
  Menu, Bell, Mail, Wallet, MessageSquare, 
  Activity, Info, Settings, LogOut, 
  TrendingUp, CheckCircle, AlertCircle, Send, Users, Target, X
} from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Page, User as UserType, ProjectLevel, Member, FeedStory, ChatMessage } from '../App';

interface DashboardProps {
  user: UserType | null;
  projectLevels: ProjectLevel[];
  members: Member[];
  feedStories: FeedStory[];
  chatMessages: ChatMessage[];
  onNavigate: (page: Page) => void;
}

export function Dashboard({ user, projectLevels, members, feedStories, chatMessages, onNavigate }: DashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('features');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedStory, setSelectedStory] = useState<FeedStory | null>(null);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<ProjectLevel | null>(null);
  const [quickChatOpen, setQuickChatOpen] = useState(false);
  const [selectedCrypto, setSelectedCrypto] = useState<'SOL' | 'BNB' | 'TON'>('SOL');
  const [unreadCount, setUnreadCount] = useState(4);
  const [selectedNotification, setSelectedNotification] = useState<any>(null);

  const notifications = [
    { id: 1, type: 'welcome', title: 'Welcome to BON TECH!', message: 'Your account has been created successfully. Welcome to the Build ON-Tech community. We are excited to have you join our elite group of technical professionals.', image: '/images/notifications/welcome.jpg', time: '2 min ago', fullContent: 'Your account has been created successfully. Welcome to the Build ON-Tech community. We are excited to have you join our elite group of technical professionals. Explore the dashboard to discover all the features available to you.' },
    { id: 2, type: 'verification', title: 'Account Under Review', message: 'Your verification is pending admin approval.', image: '/images/notifications/verification.jpg', time: '1 hour ago', fullContent: 'Your account verification is currently under review by our admin team. This process typically takes 24-48 hours. You will receive a notification once your account has been verified.' },
    { id: 3, type: 'chat', title: 'New Message from ByteQueen', message: 'ByteQueen sent you a message in BON-TECH group.', image: '/images/notifications/chat.jpg', time: '2 hours ago', fullContent: 'ByteQueen: "Hello everyone! Excited to be part of this group. Looking forward to collaborating with all of you on upcoming projects!"' },
    { id: 4, type: 'binding', title: 'Wallet Binding Available', message: 'Bind your wallet to start tracking balances.', image: '/images/notifications/binding.jpg', time: '1 day ago', fullContent: 'You can now bind your cryptocurrency wallets to track your balances in real-time. We support SOL, BNB, and TON blockchains. Go to the Binding page to get started.' },
  ];

  const handleNotificationClick = (notif: any) => {
    setSelectedNotification(notif);
    if (unreadCount > 0) {
      setUnreadCount(unreadCount - 1);
    }
  };

  const cryptoData = {
    SOL: { balance: 0, price: 145.32, icon: '◎' },
    BNB: { balance: 0, price: 612.45, icon: '⬡' },
    TON: { balance: 0, price: 5.78, icon: '△' },
  };

  const totalBalance = Object.values(cryptoData).reduce((acc, curr) => acc + (curr.balance * curr.price), 0);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity, active: true },
    { id: 'binding', label: 'Binding', icon: Wallet },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'status', label: 'Status', icon: TrendingUp },
    { id: 'about', label: 'About', icon: Info },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Profile Section */}
      <div className="p-6 border-b border-cyan-500/20">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img 
              src={user?.avatar || '/images/avatars/avatar-1.jpg'} 
              alt="Profile" 
              className="w-16 h-16 rounded-xl border-2 border-cyan-400/50"
            />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-black flex items-center justify-center">
              <CheckCircle className="w-3 h-3 text-white" />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-white">{user?.username || 'Guest'}</h3>
            <p className="text-sm text-cyan-400/60">{user?.hackerId || 'H-0000'}</p>
            <div className="flex items-center gap-2 mt-1">
              <img src="/images/logos/whatsapp-tech.jpg" alt="WhatsApp" className="w-4 h-4 rounded" />
              <span className="text-xs text-cyan-400/40">{user?.phone || 'No phone'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => {
                  if (item.id === 'dashboard') {
                    setSidebarOpen(false);
                  } else {
                    onNavigate(item.id as Page);
                  }
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  item.active 
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                    : 'text-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-400'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-cyan-500/20">
        <button 
          onClick={() => onNavigate('settings')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-400 transition-all mb-2"
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
        <button 
          onClick={() => onNavigate('index')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400/60 hover:bg-red-500/10 hover:text-red-400 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#05080f]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-xl border-b border-cyan-500/20">
        <div className="flex items-center justify-between h-16 px-4">
          {/* Menu Button */}
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetTrigger asChild>
              <button className="p-2 rounded-lg hover:bg-cyan-500/10 transition-colors">
                <Menu className="w-6 h-6 text-cyan-400" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0 sidebar-glass border-r border-cyan-500/20">
              <SidebarContent />
            </SheetContent>
          </Sheet>

          {/* Title */}
          <h1 className="text-lg font-bold neon-text" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            BON TECH
          </h1>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <button 
              onClick={() => setNotificationsOpen(true)}
              className="relative p-2 rounded-lg hover:bg-cyan-500/10 transition-colors"
            >
              <Mail className="w-5 h-5 text-cyan-400" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Profile */}
            <button 
              onClick={() => onNavigate('settings')}
              className="w-10 h-10 rounded-full border-2 border-cyan-400/50 overflow-hidden hover:border-cyan-400 transition-colors"
            >
              <img 
                src={user?.avatar || '/images/avatars/avatar-1.jpg'} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-24 px-4">
        {/* Balance Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {/* Total Balance */}
          <div className="glass-card-strong p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-cyan-400/60 text-sm">Total Balance</h3>
              <div className="relative">
                <select 
                  value={selectedCrypto}
                  onChange={(e) => setSelectedCrypto(e.target.value as any)}
                  className="bg-black/50 border border-cyan-500/30 rounded-lg px-3 py-1 text-sm text-cyan-400"
                >
                  <option value="SOL">SOL</option>
                  <option value="BNB">BNB</option>
                  <option value="TON">TON</option>
                </select>
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-2">
              ${totalBalance.toFixed(2)}
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-cyan-400">{cryptoData[selectedCrypto].icon}</span>
              <span className="text-cyan-400/60">
                {cryptoData[selectedCrypto].balance} {selectedCrypto}
              </span>
              <span className="text-cyan-400/40">
                (${(cryptoData[selectedCrypto].balance * cryptoData[selectedCrypto].price).toFixed(2)})
              </span>
            </div>
          </div>

          {/* Banner Carousel */}
          <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden h-32">
            <div className="relative h-full">
              {['/images/banners/banner-1.jpg', '/images/banners/banner-2.jpg'].map((banner, i) => (
                <img 
                  key={i}
                  src={banner} 
                  alt="" 
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${i === 0 ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="text-xs text-cyan-400/60">Featured</span>
                <p className="text-sm text-white font-semibold">BON TECH Community</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full bg-black/50 border border-cyan-500/20 rounded-xl p-1 mb-6">
            {['features', 'membership', 'status', 'feeds'].map((tab) => (
              <TabsTrigger 
                key={tab}
                value={tab}
                className="flex-1 capitalize data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400 rounded-lg"
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Features Tab */}
          <TabsContent value="features" className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Project Levels
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectLevels.map((level) => (
                <button 
                  key={level.id} 
                  onClick={() => setSelectedLevel(level)}
                  className={`glass-card p-4 rounded-xl text-left hover:border-cyan-400/50 transition-all ${
                    level.status === 'locked' ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <img 
                      src={`/images/project-levels/level-${level.id}-${level.name.toLowerCase()}.jpg`}
                      alt={level.name}
                      className="w-24 h-24 rounded-lg object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/project-levels/level-1-briefing.jpg';
                      }}
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-white">{level.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          level.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                          level.status === 'in-progress' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {level.status === 'completed' ? '✓ Done' : level.status === 'locked' ? '🔒 Locked' : 'In Progress'}
                        </span>
                      </div>
                      
                      {level.status !== 'locked' && (
                        <div className="space-y-2">
                          {level.attendance > 0 && (
                            <div className="flex justify-between text-xs">
                              <span className="text-cyan-400/60">Attendance</span>
                              <span className="text-cyan-400">{level.attendance} members</span>
                            </div>
                          )}
                          {level.accuracy > 0 && (
                            <div className="flex justify-between text-xs">
                              <span className="text-cyan-400/60">Accuracy</span>
                              <span className="text-cyan-400">{level.accuracy}%</span>
                            </div>
                          )}
                          {level.smoothProcess > 0 && (
                            <div className="flex justify-between text-xs">
                              <span className="text-cyan-400/60">Smooth Process</span>
                              <span className="text-cyan-400">{level.smoothProcess}%</span>
                            </div>
                          )}
                          {level.errors > 0 && (
                            <div className="flex justify-between text-xs">
                              <span className="text-cyan-400/60">Errors</span>
                              <span className="text-red-400">{level.errors} times</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </TabsContent>

          {/* Membership Tab */}
          <TabsContent value="membership" className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Members
            </h2>
            <div className="space-y-3">
              {members.map((member) => (
                <button
                  key={member.id}
                  onClick={() => setSelectedMember(member)}
                  className="w-full glass-card p-4 rounded-xl flex items-center gap-4 hover:border-cyan-400/50 transition-colors text-left"
                >
                  <img src={member.avatar} alt={member.username} className="w-12 h-12 rounded-lg" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{member.username}</span>
                      {member.isVerified && <CheckCircle className="w-4 h-4 text-green-400" />}
                    </div>
                    <span className="text-xs text-cyan-400/60">{member.hackerId}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-cyan-400">{member.progress}%</div>
                    <div className="text-xs text-cyan-400/40">Progress</div>
                  </div>
                </button>
              ))}
            </div>
          </TabsContent>

          {/* Status Tab */}
          <TabsContent value="status" className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Member Status
            </h2>
            <div className="space-y-3">
              {members.filter(m => m.isVerified).map((member) => (
                <button
                  key={member.id}
                  onClick={() => setSelectedMember(member)}
                  className="w-full glass-card p-4 rounded-xl text-left hover:border-cyan-400/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <img src={member.avatar} alt={member.username} className="w-14 h-14 rounded-lg" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-white">{member.username}</span>
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      </div>
                      <div className="w-full bg-cyan-900/30 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-cyan-400 to-blue-400 h-full rounded-full transition-all"
                          style={{ width: `${member.progress}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-cyan-400">{member.progress}%</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </TabsContent>

          {/* Feeds Tab */}
          <TabsContent value="feeds" className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Stories & News
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {feedStories.map((story) => (
                <button
                  key={story.id}
                  onClick={() => setSelectedStory(story)}
                  className="glass-card rounded-xl overflow-hidden hover:border-cyan-400/50 transition-colors text-left"
                >
                  <img src={story.image} alt={story.title} className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <h3 className="font-semibold text-white mb-2 line-clamp-1">{story.title}</h3>
                    <p className="text-sm text-cyan-400/60 line-clamp-2">{story.excerpt}</p>
                  </div>
                </button>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Floating Chat Button */}
      <button
        onClick={() => setQuickChatOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center hover:bg-cyan-500/30 transition-colors z-30"
      >
        <MessageSquare className="w-6 h-6 text-cyan-400" />
        {chatMessages.length > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
            {chatMessages.length}
          </span>
        )}
      </button>

      {/* Notifications Drawer */}
      {notificationsOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/60" onClick={() => setNotificationsOpen(false)} />
          <div className="relative w-full max-w-md h-full bg-[#0a0f1a] border-l border-cyan-500/20 overflow-y-auto">
            <div className="p-4 border-b border-cyan-500/20 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Bell className="w-5 h-5 text-cyan-400" />
                Notifications
              </h2>
              <button 
                onClick={() => setNotificationsOpen(false)}
                className="p-2 rounded-lg hover:bg-cyan-500/10 text-cyan-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              {notifications.map((notif) => (
                <button
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  className="w-full glass-card p-4 rounded-lg flex gap-3 text-left hover:border-cyan-400/50 transition-colors"
                >
                  <img src={notif.image} alt="" className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-white text-sm truncate">{notif.title}</h4>
                    <p className="text-xs text-cyan-400/60 mt-1 line-clamp-2">{notif.message}</p>
                    <span className="text-xs text-cyan-400/40 mt-2">{notif.time}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full Notification View (Gmail Style) */}
      {selectedNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80" onClick={() => setSelectedNotification(null)} />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card-strong rounded-2xl border border-cyan-500/20">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img src="/images/logos/bontech-logo.jpg" alt="BON TECH" className="w-10 h-10 rounded-full" />
                  <div>
                    <h3 className="font-semibold text-white">BON TECH</h3>
                    <p className="text-xs text-cyan-400/60">to {user?.email || 'you'}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedNotification(null)}
                  className="p-2 rounded-lg hover:bg-cyan-500/10 text-cyan-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <img src={selectedNotification.image} alt="" className="w-full h-48 object-cover rounded-xl mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">{selectedNotification.title}</h2>
              <p className="text-sm text-cyan-400/40 mb-4">{selectedNotification.time}</p>
              <div className="prose prose-invert max-w-none">
                <p className="text-cyan-200/80 leading-relaxed">{selectedNotification.fullContent}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Story Dialog */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80" onClick={() => setSelectedStory(null)} />
          <div className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto glass-card-strong rounded-2xl border border-cyan-500/20">
            <button 
              onClick={() => setSelectedStory(null)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-cyan-500/10 text-cyan-400 z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={selectedStory.image} alt={selectedStory.title} className="w-full h-48 object-cover rounded-t-2xl" />
            <div className="p-6">
              <h2 className="text-2xl font-bold text-white mb-4">{selectedStory.title}</h2>
              <p className="text-cyan-300/80 leading-relaxed">{selectedStory.content}</p>
            </div>
          </div>
        </div>
      )}

      {/* Member Dialog */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80" onClick={() => setSelectedMember(null)} />
          <div className="relative w-full max-w-md glass-card-strong rounded-2xl border border-cyan-500/20 p-6">
            <button 
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-cyan-500/10 text-cyan-400"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-4 mb-6">
              <img src={selectedMember.avatar} alt={selectedMember.username} className="w-20 h-20 rounded-xl" />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white">{selectedMember.username}</h3>
                  {selectedMember.isVerified && <CheckCircle className="w-5 h-5 text-green-400" />}
                </div>
                <p className="text-cyan-400/60">{selectedMember.hackerId}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <span className="text-sm text-cyan-400/60">Progress</span>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex-1 bg-cyan-900/30 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-cyan-400 to-blue-400 h-full rounded-full"
                      style={{ width: `${selectedMember.progress}%` }}
                    />
                  </div>
                  <span className="text-cyan-400 font-semibold">{selectedMember.progress}%</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-3 rounded-lg">
                  <span className="text-xs text-cyan-400/60">Behavior</span>
                  <p className="text-cyan-400 font-semibold">{selectedMember.behavior}</p>
                </div>
                <div className="glass-card p-3 rounded-lg">
                  <span className="text-xs text-cyan-400/60">Activeness</span>
                  <p className="text-cyan-400 font-semibold">{selectedMember.activeness}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Level Detail Dialog */}
      {selectedLevel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80" onClick={() => setSelectedLevel(null)} />
          <div className="relative w-full max-w-lg glass-card-strong rounded-2xl border border-cyan-500/20 overflow-hidden">
            <img 
              src={`/images/project-levels/level-${selectedLevel.id}-${selectedLevel.name.toLowerCase()}.jpg`}
              alt={selectedLevel.name}
              className="w-full h-48 object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/project-levels/level-1-briefing.jpg';
              }}
            />
            <button 
              onClick={() => setSelectedLevel(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-black/50 hover:bg-cyan-500/20 text-cyan-400"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">{selectedLevel.name}</h2>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  selectedLevel.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                  selectedLevel.status === 'in-progress' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {selectedLevel.status === 'completed' ? '✓ Completed' : selectedLevel.status === 'locked' ? '🔒 Locked' : '⏳ In Progress'}
                </span>
              </div>
              
              {selectedLevel.status !== 'locked' && (
                <div className="grid grid-cols-2 gap-4">
                  {selectedLevel.attendance > 0 && (
                    <div className="glass-card p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-cyan-400/60 text-sm mb-1">
                        <Users className="w-4 h-4" />
                        Attendance
                      </div>
                      <span className="text-2xl font-bold text-white">{selectedLevel.attendance}</span>
                      <span className="text-sm text-cyan-400/60"> members</span>
                    </div>
                  )}
                  {selectedLevel.accuracy > 0 && (
                    <div className="glass-card p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-cyan-400/60 text-sm mb-1">
                        <Target className="w-4 h-4" />
                        Accuracy
                      </div>
                      <span className="text-2xl font-bold text-cyan-400">{selectedLevel.accuracy}%</span>
                    </div>
                  )}
                  {selectedLevel.smoothProcess > 0 && (
                    <div className="glass-card p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-cyan-400/60 text-sm mb-1">
                        <TrendingUp className="w-4 h-4" />
                        Smooth Process
                      </div>
                      <span className="text-2xl font-bold text-green-400">{selectedLevel.smoothProcess}%</span>
                    </div>
                  )}
                  {selectedLevel.errors > 0 && (
                    <div className="glass-card p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-red-400/60 text-sm mb-1">
                        <AlertCircle className="w-4 h-4" />
                        Errors
                      </div>
                      <span className="text-2xl font-bold text-red-400">{selectedLevel.errors}</span>
                      <span className="text-sm text-red-400/60"> times</span>
                    </div>
                  )}
                  {selectedLevel.challenges && (
                    <div className="glass-card p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-cyan-400/60 text-sm mb-1">
                        <CheckCircle className="w-4 h-4" />
                        Challenges
                      </div>
                      <span className="text-2xl font-bold text-white">{selectedLevel.challenges}</span>
                    </div>
                  )}
                  {selectedLevel.fastLearning && (
                    <div className="glass-card p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-cyan-400/60 text-sm mb-1">
                        <TrendingUp className="w-4 h-4" />
                        Fast Learning
                      </div>
                      <span className="text-2xl font-bold text-cyan-400">{selectedLevel.fastLearning}%</span>
                    </div>
                  )}
                  {selectedLevel.stage && (
                    <div className="glass-card p-4 rounded-lg col-span-2">
                      <div className="flex items-center gap-2 text-cyan-400/60 text-sm mb-1">
                        <Activity className="w-4 h-4" />
                        Current Stage
                      </div>
                      <span className="text-xl font-bold text-yellow-400">{selectedLevel.stage}</span>
                    </div>
                  )}
                </div>
              )}
              
              {selectedLevel.status === 'locked' && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🔒</span>
                  </div>
                  <p className="text-gray-400">This level is locked. Complete previous levels to unlock.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick Chat Dialog */}
      {quickChatOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80" onClick={() => setQuickChatOpen(false)} />
          <div className="relative w-full max-w-md glass-card-strong rounded-2xl border border-cyan-500/20 p-6">
            <button 
              onClick={() => setQuickChatOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-cyan-500/10 text-cyan-400"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-cyan-400" />
              Quick Chat
            </h2>
            <div className="space-y-4">
              {chatMessages.length === 0 ? (
                <div className="text-center py-8">
                  <AlertCircle className="w-12 h-12 text-cyan-400/40 mx-auto mb-4" />
                  <p className="text-cyan-400/60">No chats yet</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {chatMessages.slice(-5).map((msg) => (
                    <div key={msg.id} className="flex gap-3">
                      <img src={msg.senderAvatar} alt="" className="w-8 h-8 rounded-full" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-cyan-400">{msg.senderName}</span>
                          <span className="text-xs text-cyan-400/40">
                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-sm text-white">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <button 
                onClick={() => {
                  setQuickChatOpen(false);
                  onNavigate('chat');
                }}
                className="w-full glow-button text-cyan-100 py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Open Full Chat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
