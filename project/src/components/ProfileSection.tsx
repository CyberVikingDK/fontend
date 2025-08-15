import React, { useState, useRef, useEffect } from 'react';
import { ChevronUp, Sun, LogIn } from 'lucide-react';

interface ProfileSectionProps {
  username?: string;
  isGuest?: boolean;
}

export function ProfileSection({ username = "Guest", isGuest = true }: ProfileSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getInitials = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Dropdown Menu */}
      {isOpen && (
        <div className="absolute bottom-full left-0 mb-2 w-full bg-[#18181B] border border-white/20 rounded-lg shadow-xl backdrop-blur-sm z-50">
          <div className="p-2">
            <button className="w-full flex items-center gap-3 px-3 py-3 hover:bg-white/10 rounded-lg transition-all duration-200 text-left group">
              <Sun size={18} className="text-gray-400 group-hover:text-gray-300" />
              <span className="text-gray-200 text-sm group-hover:text-white">Toggle light mode</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-3 hover:bg-white/10 rounded-lg transition-all duration-200 text-left group">
              <LogIn size={18} className="text-gray-400 group-hover:text-gray-300" />
              <span className="text-gray-200 text-sm group-hover:text-white">Login to your account</span>
            </button>
          </div>
        </div>
      )}

      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-3 px-3 py-3 hover:bg-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm border border-transparent hover:border-white/10 group"
      >
        <div className="relative">
          <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20 group-hover:border-white/30">
            <span className="text-gray-300 text-sm font-semibold group-hover:text-white">
              {getInitials(username)}
            </span>
          </div>
          {isGuest && (
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#18181B]">
              <div className="w-full h-full bg-green-400 rounded-full animate-pulse"></div>
            </div>
          )}
        </div>
        <div className="flex-1 text-left">
          <p className="text-gray-200 text-sm font-medium group-hover:text-white">
            {username}
          </p>
        </div>
        <ChevronUp 
          size={16} 
          className={`text-gray-400 group-hover:text-gray-300 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>
    </div>
  );
}