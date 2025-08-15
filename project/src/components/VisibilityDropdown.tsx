import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Lock, Globe } from 'lucide-react';

interface VisibilityOption {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
}

interface VisibilityDropdownProps {
  selectedVisibility: string;
  onVisibilityChange: (visibilityId: string) => void;
}

export function VisibilityDropdown({ selectedVisibility, onVisibilityChange }: VisibilityDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const visibilityOptions: VisibilityOption[] = [
    {
      id: 'private',
      name: 'Private',
      description: 'Only you can access this chat',
      icon: <Lock size={16} />
    },
    {
      id: 'public',
      name: 'Public',
      description: 'Anyone with the link can access this chat',
      icon: <Globe size={16} />
    }
  ];

  const selectedVisibilityData = visibilityOptions.find(v => v.id === selectedVisibility) || visibilityOptions[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-200 hover:text-white transition-all duration-200 text-sm backdrop-blur-sm border border-white/10 hover:border-white/20"
      >
        {selectedVisibilityData.icon}
        <span>{selectedVisibilityData.name}</span>
        <ChevronDown size={16} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-[#18181B] border border-white/20 rounded-lg shadow-xl backdrop-blur-sm z-50">
          <div className="p-2">
            {visibilityOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => {
                  onVisibilityChange(option.id);
                  setIsOpen(false);
                }}
                className="w-full flex items-start justify-between p-3 hover:bg-white/10 rounded-lg transition-all duration-200 text-left group"
              >
                <div className="flex items-start gap-3 flex-1">
                  <div className="text-gray-400 group-hover:text-gray-300 mt-0.5">
                    {option.icon}
                  </div>
                  <div>
                    <div className="text-gray-200 font-medium group-hover:text-white">
                      {option.name}
                    </div>
                    <div className="text-gray-400 text-sm mt-1 group-hover:text-gray-300">
                      {option.description}
                    </div>
                  </div>
                </div>
                {selectedVisibility === option.id && (
                  <Check size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}