import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Paperclip, Image, MoreVertical, Phone, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ChatMessage, Member } from '../App';

interface ChatPageProps {
  messages: ChatMessage[];
  members: Member[];
  onSendMessage: (message: ChatMessage) => void;
  onBack: () => void;
}

export function ChatPage({ messages, members, onSendMessage, onBack }: ChatPageProps) {
  const [activeChat, setActiveChat] = useState<string>('group');
  const [messageText, setMessageText] = useState('');
  const [selectedWallpaper] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const wallpapers = [
    '/images/chat-wallpapers/chat-bg-1.jpg',
    '/images/chat-wallpapers/chat-bg-2.jpg',
    '/images/chat-wallpapers/chat-bg-3.jpg',
    '/images/chat-wallpapers/chat-bg-4.jpg',
    '/images/chat-wallpapers/chat-bg-5.jpg',
  ];

  interface ChatItem {
    id: string;
    name: string;
    avatar: string;
    isGroup: boolean;
    memberCount?: number;
  }

  const chatList: ChatItem[] = [
    { id: 'group', name: 'BON-TECH', avatar: '/images/avatars/group-avatar.jpg', isGroup: true, memberCount: 24 },
    ...members.map(m => ({ id: m.id, name: m.username, avatar: m.avatar, isGroup: false })),
  ];

  const filteredMessages = messages.filter(m => 
    activeChat === 'group' ? m.isGroup : (m.senderId === activeChat || m.senderId === 'me')
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [filteredMessages]);

  const handleSend = () => {
    if (messageText.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        senderId: 'me',
        senderName: 'You',
        senderAvatar: '/images/avatars/avatar-1.jpg',
        content: messageText.trim(),
        timestamp: new Date(),
        isGroup: activeChat === 'group',
      };
      onSendMessage(newMessage);
      setMessageText('');
    }
  };

  const activeChatData = chatList.find(c => c.id === activeChat);

  return (
    <div className="min-h-screen bg-[#05080f] flex">
      {/* Chat List Sidebar */}
      <div className="w-80 border-r border-cyan-500/20 bg-black/50 hidden md:block">
        <div className="p-4 border-b border-cyan-500/20">
          <h2 className="text-lg font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Messages
          </h2>
        </div>
        <div className="overflow-y-auto h-[calc(100vh-73px)]">
          {chatList.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setActiveChat(chat.id)}
              className={`w-full p-4 flex items-center gap-3 hover:bg-cyan-500/10 transition-colors ${
                activeChat === chat.id ? 'bg-cyan-500/20 border-l-2 border-cyan-400' : ''
              }`}
            >
              <div className="relative">
                <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full" />
                {chat.isGroup && chat.memberCount && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center text-xs text-white">
                    {chat.memberCount}
                  </div>
                )}
              </div>
              <div className="flex-1 text-left">
                <h4 className="font-semibold text-white">{chat.name}</h4>
                <p className="text-xs text-cyan-400/60">
                  {chat.isGroup ? 'Build ON-Tech Community' : 'Private Message'}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-black/80 backdrop-blur-xl border-b border-cyan-500/20">
          <div className="flex items-center justify-between h-16 px-4">
            <div className="flex items-center gap-3">
              <button 
                onClick={onBack}
                className="md:hidden p-2 rounded-lg hover:bg-cyan-500/10 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-cyan-400" />
              </button>
              <img src={activeChatData?.avatar} alt="" className="w-10 h-10 rounded-full" />
              <div>
                <h3 className="font-semibold text-white">{activeChatData?.name}</h3>
                <p className="text-xs text-cyan-400/60">
                  {activeChatData?.isGroup ? `${activeChatData.memberCount || 0} members` : 'Online'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-cyan-500/10 text-cyan-400">
                <Phone className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg hover:bg-cyan-500/10 text-cyan-400">
                <Video className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg hover:bg-cyan-500/10 text-cyan-400">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Messages */}
        <div 
          className="flex-1 overflow-y-auto p-4"
          style={{
            backgroundImage: `url(${wallpapers[selectedWallpaper]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="space-y-4">
            {filteredMessages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-3 ${msg.senderId === 'me' ? 'flex-row-reverse' : ''}`}
              >
                <img src={msg.senderAvatar} alt="" className="w-8 h-8 rounded-full" />
                <div className={`max-w-[70%] ${msg.senderId === 'me' ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-cyan-400/60">{msg.senderName}</span>
                    <span className="text-xs text-cyan-400/40">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className={`glass-card px-4 py-2 rounded-2xl ${
                    msg.senderId === 'me' ? 'bg-cyan-500/30' : ''
                  }`}>
                    <p className="text-white">{msg.content}</p>
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-black/80 backdrop-blur-xl border-t border-cyan-500/20 p-4">
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-cyan-500/10 text-cyan-400">
              <Paperclip className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg hover:bg-cyan-500/10 text-cyan-400">
              <Image className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 cyber-input"
              placeholder="Type a message..."
            />
            <Button 
              onClick={handleSend}
              disabled={!messageText.trim()}
              className="glow-button text-cyan-100 px-4 py-2 disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
