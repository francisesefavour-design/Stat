import { useState, useEffect } from 'react';
import { SplashScreen } from './pages/SplashScreen';
import { PublicIndex } from './pages/PublicIndex';
import { SignupPage } from './pages/SignupPage';
import { LoadingPage } from './pages/LoadingPage';
import { VerificationForm } from './pages/VerificationForm';
import { Dashboard } from './pages/Dashboard';
import { BindingPage } from './pages/BindingPage';
import { ChatPage } from './pages/ChatPage';
import { StatusPage } from './pages/StatusPage';
import { AboutPage } from './pages/AboutPage';
import { SettingsPage } from './pages/SettingsPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { LoginPage } from './pages/LoginPage';

export type Page = 
  | 'splash' 
  | 'index' 
  | 'signup' 
  | 'login'
  | 'loading' 
  | 'verification' 
  | 'dashboard' 
  | 'binding' 
  | 'chat' 
  | 'status' 
  | 'about' 
  | 'settings'
  | 'admin';

export interface User {
  id: string;
  username: string;
  email: string;
  hackerId: string;
  userNumber: string;
  phone: string;
  avatar: string;
  isVerified: boolean;
  isAdmin: boolean;
  wallets: Wallet[];
}

export interface Wallet {
  id: string;
  type: 'SOL' | 'BNB' | 'TON';
  address: string;
  balance: number;
}

export interface ProjectLevel {
  id: number;
  name: string;
  status: 'completed' | 'in-progress' | 'locked';
  attendance: number;
  accuracy: number;
  errors: number;
  smoothProcess: number;
  challenges?: number;
  fastLearning?: number;
  stage?: string;
}

export interface Member {
  id: string;
  username: string;
  avatar: string;
  hackerId: string;
  isVerified: boolean;
  progress: number;
  behavior: string;
  activeness: string;
}

export interface FeedStory {
  id: string;
  title: string;
  image: string;
  excerpt: string;
  content: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: Date;
  isGroup: boolean;
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('splash');
  const [user, setUser] = useState<User | null>(null);

  // Sample data
  const [projectLevels] = useState<ProjectLevel[]>([
    { 
      id: 1, 
      name: 'Briefing', 
      status: 'completed', 
      attendance: 32, 
      accuracy: 0, 
      errors: 178, 
      smoothProcess: 53,
      challenges: 78,
      fastLearning: 62
    },
    { 
      id: 2, 
      name: 'Brute Forcing', 
      status: 'completed', 
      attendance: 23, 
      accuracy: 74, 
      errors: 34, 
      smoothProcess: 72 
    },
    { 
      id: 3, 
      name: 'Cracking', 
      status: 'completed', 
      attendance: 24, 
      accuracy: 85, 
      errors: 18, 
      smoothProcess: 82,
      stage: 'Level 2 Step'
    },
    { 
      id: 4, 
      name: 'Attacking', 
      status: 'in-progress', 
      attendance: 0, 
      accuracy: 0, 
      errors: 0, 
      smoothProcess: 0 
    },
    { 
      id: 5, 
      name: 'Debursement', 
      status: 'locked', 
      attendance: 0, 
      accuracy: 0, 
      errors: 0, 
      smoothProcess: 0 
    },
  ]);

  const [members] = useState<Member[]>([
    { id: '1', username: 'ShadowWalker', avatar: '/images/avatars/avatar-1.jpg', hackerId: 'H-7829', isVerified: true, progress: 85, behavior: 'Excellent', activeness: 'Very High' },
    { id: '2', username: 'ByteQueen', avatar: '/images/avatars/avatar-2.jpg', hackerId: 'H-4521', isVerified: true, progress: 92, behavior: 'Outstanding', activeness: 'High' },
    { id: '3', username: 'CyberGhost', avatar: '/images/avatars/avatar-3.jpg', hackerId: 'H-9983', isVerified: true, progress: 78, behavior: 'Good', activeness: 'Medium' },
    { id: '4', username: 'NeoMatrix', avatar: '/images/avatars/avatar-1.jpg', hackerId: 'H-1124', isVerified: false, progress: 45, behavior: 'Average', activeness: 'Low' },
    { id: '5', username: 'PhantomByte', avatar: '/images/avatars/avatar-2.jpg', hackerId: 'H-6678', isVerified: true, progress: 88, behavior: 'Excellent', activeness: 'High' },
  ]);

  const [feedStories] = useState<FeedStory[]>([
    { 
      id: '1', 
      title: 'The Ghost in the Machine: Legendary Hackers', 
      image: '/images/feeds/feed-1.jpg',
      excerpt: 'Discover the stories of the most elusive hackers who shaped the digital world...',
      content: 'In the depths of the digital underground, legends are born not from fame, but from the shadows they cast. These are the stories of hackers who changed the course of history...'
    },
    { 
      id: '2', 
      title: 'Ethereum: The Origin Story', 
      image: '/images/feeds/feed-2.jpg',
      excerpt: 'How Vitalik Buterin revolutionized blockchain technology...',
      content: 'In 2013, a young programmer named Vitalik Buterin proposed a new platform that would go beyond Bitcoin\'s limitations...'
    },
    { 
      id: '3', 
      title: 'The Underground Digital Economy', 
      image: '/images/feeds/feed-3.jpg',
      excerpt: 'Exploring the hidden markets of the dark web...',
      content: 'Beneath the surface of the visible internet lies a vast network of anonymous transactions...'
    },
    { 
      id: '4', 
      title: 'Operation: Crypto Drain', 
      image: '/images/feeds/feed-4.jpg',
      excerpt: 'The most notorious crypto heists in history...',
      content: 'From Mt. Gox to Poly Network, these are the stories of the biggest cryptocurrency thefts...'
    },
    { 
      id: '5', 
      title: 'Satoshi Nakamoto: The Mystery', 
      image: '/images/feeds/feed-5.jpg',
      excerpt: 'Who is the creator of Bitcoin? The search continues...',
      content: 'Since 2008, the identity of Bitcoin\'s creator has remained one of the greatest mysteries...'
    },
    { 
      id: '6', 
      title: 'The Ransomware Epidemic', 
      image: '/images/feeds/feed-6.jpg',
      excerpt: 'How ransomware became a billion-dollar industry...',
      content: 'Ransomware attacks have evolved from simple viruses to sophisticated operations...'
    },
    { 
      id: '7', 
      title: 'NFT Revolution: Digital Art Boom', 
      image: '/images/feeds/feed-7.jpg',
      excerpt: 'The rise and fall of the NFT market...',
      content: 'Non-fungible tokens took the world by storm, transforming how we think about digital ownership...'
    },
    { 
      id: '8', 
      title: 'DeFi: Financial Revolution', 
      image: '/images/feeds/feed-8.jpg',
      excerpt: 'Decentralized finance and the future of banking...',
      content: 'DeFi protocols are reshaping the financial landscape, offering new ways to lend, borrow, and trade...'
    },
    { 
      id: '9', 
      title: 'Human Hacking: Social Engineering', 
      image: '/images/feeds/feed-9.jpg',
      excerpt: 'The art of manipulating the human mind...',
      content: 'The weakest link in any security system is often the human element...'
    },
    { 
      id: '10', 
      title: 'Quantum Fall: The End of Secrecy', 
      image: '/images/feeds/feed-10.jpg',
      excerpt: 'How quantum computing threatens encryption...',
      content: 'The dawn of quantum computing brings both promise and peril for cybersecurity...'
    },
  ]);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: '1', senderId: 'group', senderName: 'BON-TECH Group', senderAvatar: '/images/avatars/group-avatar.jpg', content: 'Welcome to BON-TECH! Build ON-Tech community.', timestamp: new Date(), isGroup: true },
    { id: '2', senderId: '2', senderName: 'ByteQueen', senderAvatar: '/images/avatars/avatar-2.jpg', content: 'Hello everyone! Excited to be part of this group.', timestamp: new Date(Date.now() - 3600000), isGroup: true },
    { id: '3', senderId: '1', senderName: 'ShadowWalker', senderAvatar: '/images/avatars/avatar-1.jpg', content: 'Welcome! Let\'s build something amazing together.', timestamp: new Date(Date.now() - 1800000), isGroup: true },
  ]);

  useEffect(() => {
    // Auto-splash timer
    if (currentPage === 'splash') {
      const timer = setTimeout(() => {
        setCurrentPage('index');
      }, 20000);
      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  const handleSignup = (userData: Partial<User>) => {
    setUser({ ...user, ...userData } as User);
    setCurrentPage('loading');
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleVerificationSubmit = (verificationData: Partial<User>) => {
    setUser({ ...user, ...verificationData, isVerified: false } as User);
    setCurrentPage('dashboard');
  };

  const handleAddWallet = (wallet: Wallet) => {
    if (user) {
      setUser({ ...user, wallets: [...(user.wallets || []), wallet] });
    }
  };

  const handleSendMessage = (message: ChatMessage) => {
    setChatMessages([...chatMessages, message]);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'splash':
        return <SplashScreen onComplete={() => setCurrentPage('index')} />;
      case 'index':
        return <PublicIndex onSignup={() => setCurrentPage('signup')} onLogin={() => setCurrentPage('login')} />;
      case 'signup':
        return <SignupPage onSignup={handleSignup} onBack={() => setCurrentPage('index')} />;
      case 'login':
        return <LoginPage onLogin={handleLogin} onBack={() => setCurrentPage('index')} />;
      case 'loading':
        return <LoadingPage onComplete={() => setCurrentPage('verification')} />;
      case 'verification':
        return <VerificationForm onSubmit={handleVerificationSubmit} user={user} />;
      case 'dashboard':
        return (
          <Dashboard 
            user={user} 
            projectLevels={projectLevels}
            members={members}
            feedStories={feedStories}
            chatMessages={chatMessages}
            onNavigate={setCurrentPage}
          />
        );
      case 'binding':
        return <BindingPage user={user} onAddWallet={handleAddWallet} onBack={() => setCurrentPage('dashboard')} />;
      case 'chat':
        return <ChatPage messages={chatMessages} members={members} onSendMessage={handleSendMessage} onBack={() => setCurrentPage('dashboard')} />;
      case 'status':
        return <StatusPage projectLevels={projectLevels} onBack={() => setCurrentPage('dashboard')} />;
      case 'about':
        return <AboutPage onBack={() => setCurrentPage('dashboard')} />;
      case 'settings':
        return <SettingsPage user={user} onUpdate={setUser} onBack={() => setCurrentPage('dashboard')} />;
      case 'admin':
        return <AdminDashboard members={members} projectLevels={projectLevels} onBack={() => setCurrentPage('dashboard')} />;
      default:
        return <PublicIndex onSignup={() => setCurrentPage('signup')} onLogin={() => setCurrentPage('login')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#05080f] text-white overflow-x-hidden">
      {renderPage()}
    </div>
  );
}

export default App;
