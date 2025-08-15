import React from 'react';
import { Plus, MessageSquare, X, Settings, User } from 'lucide-react';
import { ProfileSection } from './ProfileSection';

interface ChatHistoryItem {
  id: string;
  title: string;
  timestamp: string;
}

interface SidebarProps {
  chatHistory: ChatHistoryItem[];
  onNewChat: () => void;
  onSelectChat: (chatId: string) => void;
  selectedChatId?: string;
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ chatHistory, onNewChat, onSelectChat, selectedChatId, isOpen, onToggle }: SidebarProps) {
  const truncateTitle = (title: string, maxLength: number = 50) => {
    return title.length > maxLength ? title.substring(0, maxLength) + '...' : title;
  };

  return (
    <div className={`${isOpen ? 'w-80' : 'w-0'} bg-[#18181B] border-r border-gray-800 flex flex-col h-screen transition-all duration-300 overflow-hidden`}>
      {/* Header with New Chat Button */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Chats</h2>
          <button
            onClick={onToggle}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm"
          >
            <X size={18} />
          </button>
        </div>
        <button
          onClick={onNewChat}
          className="w-full flex items-center gap-3 px-4 py-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-200 text-gray-200 hover:text-white group backdrop-blur-sm border border-white/10"
        >
          <Plus size={18} className="text-gray-400 group-hover:text-white" />
          <span className="font-medium">New chat</span>
        </button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          <div className="text-xs text-gray-400 uppercase tracking-wider px-3 py-2 font-semibold">
            Today
          </div>
          <div className="space-y-1">
            {chatHistory.map((chat) => (
              <button
                key={chat.id}
                onClick={() => onSelectChat(chat.id)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-200 group hover:bg-white/10 backdrop-blur-sm ${
                  selectedChatId === chat.id ? 'bg-white/10 border border-white/20' : 'hover:border hover:border-white/10'
                }`}
              >
                <div className="flex items-start gap-3">
                  <MessageSquare size={16} className="text-gray-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-200 text-sm font-medium truncate group-hover:text-white">
                      {truncateTitle(chat.title)}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* End of History Message */}
        <div className="px-5 py-8">
          <p className="text-gray-500 text-sm text-center">
            You have reached the end of your chat history.
          </p>
        </div>
      </div>

      {/* User Profile & Settings */}
      <div className="p-4 border-t border-gray-800">
        <div className="space-y-2">
          <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm border border-transparent hover:border-white/10">
            <Settings size={18} className="text-gray-400" />
            <span className="text-gray-200 text-sm">Settings</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm border border-transparent hover:border-white/10">
            <User size={18} className="text-gray-400" />
            <span className="text-gray-200 text-sm">Account</span>
          </button>
        </div>
        <div className="mt-4">
          <ProfileSection username="Guest" isGuest={true} />
        </div>
      </div>
    </div>
  );
}