import React, { useState } from 'react';
import { Paperclip, ArrowUp } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  placeholder?: string;
}

export function ChatInput({ onSendMessage, placeholder = "Send a message..." }: ChatInputProps) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="p-6 bg-[#09090B] border-t border-gray-800">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className="relative flex items-center bg-white/5 rounded-2xl border border-white/10 focus-within:border-white/20 transition-colors backdrop-blur-sm">
          {/* Attachment Button */}
          <button
            type="button"
            className="absolute left-4 p-2 text-gray-400 hover:text-gray-300 hover:bg-white/10 rounded-lg transition-all duration-200"
          >
            <Paperclip size={20} />
          </button>

          {/* Text Input */}
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-gray-200 placeholder-gray-400 px-14 py-4 focus:outline-none text-base"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={!message.trim()}
            className="absolute right-3 p-2 bg-blue-600/80 hover:bg-blue-500 disabled:bg-white/10 disabled:text-gray-500 text-white rounded-lg transition-all duration-200 disabled:cursor-not-allowed backdrop-blur-sm"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </form>
    </div>
  );
}