import { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Copy, Check, Wallet, Send, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Wallet as WalletType } from '../App';

interface BindingPageProps {
  user: any;
  onAddWallet: (wallet: WalletType) => void;
  onBack: () => void;
}

// Admin wallet storage (in a real app, this would be a backend API)
export const adminWalletStore: { userId: string; username: string; wallets: WalletType[] }[] = [];

export function BindingPage({ user, onAddWallet, onBack }: BindingPageProps) {
  const [wallets, setWallets] = useState<WalletType[]>(user?.wallets || []);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<'SOL' | 'BNB' | 'TON'>('SOL');
  const [address, setAddress] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [pendingAdminWallets, setPendingAdminWallets] = useState<WalletType[]>([]);

  const cryptoTypes = [
    { type: 'SOL' as const, name: 'Solana', color: 'from-purple-500 to-blue-500', icon: '◎' },
    { type: 'BNB' as const, name: 'BNB Chain', color: 'from-yellow-500 to-orange-500', icon: '⬡' },
    { type: 'TON' as const, name: 'TON', color: 'from-blue-500 to-cyan-500', icon: '△' },
  ];

  const handleAddWallet = () => {
    if (address.trim()) {
      const newWallet: WalletType = {
        id: Date.now().toString(),
        type: selectedType,
        address: address.trim(),
        balance: 0,
      };
      
      // Add to user's wallets
      const updatedWallets = [...wallets, newWallet];
      setWallets(updatedWallets);
      onAddWallet(newWallet);
      
      // Send to admin store
      const existingUserIndex = adminWalletStore.findIndex(u => u.userId === user?.id);
      if (existingUserIndex >= 0) {
        adminWalletStore[existingUserIndex].wallets.push(newWallet);
      } else {
        adminWalletStore.push({
          userId: user?.id || 'guest',
          username: user?.username || 'Guest',
          wallets: [newWallet]
        });
      }
      
      setPendingAdminWallets([...pendingAdminWallets, newWallet]);
      setAddress('');
      setAddDialogOpen(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  const handleDeleteWallet = (id: string) => {
    setWallets(wallets.filter(w => w.id !== id));
    // Also remove from admin store
    const userIndex = adminWalletStore.findIndex(u => u.userId === user?.id);
    if (userIndex >= 0) {
      adminWalletStore[userIndex].wallets = adminWalletStore[userIndex].wallets.filter(w => w.id !== id);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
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
            Wallet Binding
          </h1>
          <div className="w-10" />
        </div>
      </header>

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 glass-card-strong px-6 py-3 rounded-xl border border-green-500/30 flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-400" />
          <span className="text-green-400">Wallet sent to admin for verification!</span>
        </div>
      )}

      {/* Main Content */}
      <main className="pt-20 pb-24 px-4">
        {/* Info Card */}
        <div className="glass-card p-4 rounded-xl mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Bind Your Wallets</h3>
              <p className="text-sm text-cyan-400/60">Connect up to 20 wallet addresses</p>
            </div>
          </div>
        </div>

        {/* Admin Notice */}
        <div className="glass-card p-4 rounded-xl mb-6 border-yellow-500/30">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-yellow-400 font-semibold">Admin Review Required</p>
              <p className="text-sm text-cyan-400/60">All wallet addresses are sent to admin for verification before being fully activated.</p>
            </div>
          </div>
        </div>

        {/* Wallet Count */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-cyan-400/60">Connected Wallets</span>
          <span className="text-cyan-400 font-semibold">{wallets.length} / 20</span>
        </div>

        {/* Pending Admin Wallets */}
        {pendingAdminWallets.length > 0 && (
          <div className="glass-card p-4 rounded-xl mb-4 border-yellow-500/30">
            <h4 className="text-sm font-semibold text-yellow-400 mb-2 flex items-center gap-2">
              <Send className="w-4 h-4" />
              Pending Admin Verification
            </h4>
            <div className="space-y-2">
              {pendingAdminWallets.map((wallet) => {
                const crypto = cryptoTypes.find(c => c.type === wallet.type);
                return (
                  <div key={wallet.id} className="flex items-center gap-2 text-sm">
                    <div className={`w-6 h-6 rounded bg-gradient-to-br ${crypto?.color} flex items-center justify-center text-white text-xs`}>
                      {crypto?.icon}
                    </div>
                    <code className="text-cyan-400/60 truncate flex-1">{wallet.address.slice(0, 20)}...</code>
                    <span className="text-xs text-yellow-400">Pending</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Wallets List */}
        <div className="space-y-3">
          {wallets.length === 0 ? (
            <div className="glass-card p-8 rounded-xl text-center">
              <Wallet className="w-12 h-12 text-cyan-400/40 mx-auto mb-4" />
              <p className="text-cyan-400/60">No wallets connected yet</p>
              <p className="text-sm text-cyan-400/40 mt-1">Add your first wallet to get started</p>
            </div>
          ) : (
            wallets.map((wallet) => {
              const crypto = cryptoTypes.find(c => c.type === wallet.type);
              return (
                <div key={wallet.id} className="glass-card p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${crypto?.color} flex items-center justify-center text-white font-bold`}>
                        {crypto?.icon}
                      </div>
                      <div>
                        <span className="font-semibold text-white">{crypto?.name}</span>
                        <span className="text-xs text-cyan-400/60 ml-2">{wallet.type}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteWallet(wallet.id)}
                      className="p-2 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 bg-black/50 rounded-lg px-3 py-2 text-sm text-cyan-400/80 truncate">
                      {wallet.address}
                    </code>
                    <button
                      onClick={() => copyToClipboard(wallet.address, wallet.id)}
                      className="p-2 rounded-lg hover:bg-cyan-500/20 text-cyan-400 transition-colors"
                    >
                      {copied === wallet.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>

      {/* Add Button */}
      {wallets.length < 20 && (
        <div className="fixed bottom-6 left-6 right-6">
          <Button 
            onClick={() => setAddDialogOpen(true)}
            className="w-full glow-button text-cyan-100 py-6 text-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Wallet
          </Button>
        </div>
      )}

      {/* Add Wallet Dialog */}
      {addDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80" onClick={() => setAddDialogOpen(false)} />
          <div className="relative w-full max-w-md glass-card-strong rounded-2xl border border-cyan-500/20 p-6">
            <h2 className="text-xl font-bold text-white mb-4">Add Wallet</h2>
            
            <div className="space-y-4">
              {/* Crypto Type Selection */}
              <div>
                <label className="block text-sm text-cyan-400/80 mb-2">Select Blockchain</label>
                <div className="grid grid-cols-3 gap-2">
                  {cryptoTypes.map((crypto) => (
                    <button
                      key={crypto.type}
                      onClick={() => setSelectedType(crypto.type)}
                      className={`p-3 rounded-xl border transition-all ${
                        selectedType === crypto.type 
                          ? 'border-cyan-400 bg-cyan-500/20' 
                          : 'border-cyan-500/20 hover:border-cyan-400/50'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${crypto.color} flex items-center justify-center text-white font-bold mx-auto mb-2`}>
                        {crypto.icon}
                      </div>
                      <span className="text-xs text-cyan-400">{crypto.type}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Address Input */}
              <div>
                <label className="block text-sm text-cyan-400/80 mb-2">Wallet Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full cyber-input"
                  placeholder={`Enter ${selectedType} address...`}
                />
              </div>

              {/* Info */}
              <div className="glass-card p-3 rounded-lg">
                <p className="text-xs text-cyan-400/60">
                  <Send className="w-3 h-3 inline mr-1" />
                  This wallet will be sent to admin for verification
                </p>
              </div>

              {/* Add Button */}
              <Button 
                onClick={handleAddWallet}
                disabled={!address.trim()}
                className="w-full glow-button text-cyan-100 py-5 disabled:opacity-50"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Wallet
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
