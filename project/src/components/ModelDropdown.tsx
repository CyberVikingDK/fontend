import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface ModelOption {
  id: string;
  name: string;
  description: string;
}

interface ModelDropdownProps {
  selectedModel: string;
  onModelChange: (modelId: string) => void;
}

export function ModelDropdown({ selectedModel, onModelChange }: ModelDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const models: ModelOption[] = [
    {
      id: 'chat',
      name: 'Chat model',
      description: 'Primary model for all-purpose chat'
    },
    {
      id: 'reasoning',
      name: 'Reasoning model',
      description: 'Uses advanced reasoning'
    }
  ];

  const selectedModelData = models.find(m => m.id === selectedModel) || models[0];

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
        <span>{selectedModelData.name}</span>
        <ChevronDown size={16} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-[#18181B] border border-white/20 rounded-lg shadow-xl backdrop-blur-sm z-50">
          <div className="p-2">
            {models.map((model) => (
              <button
                key={model.id}
                onClick={() => {
                  onModelChange(model.id);
                  setIsOpen(false);
                }}
                className="w-full flex items-start justify-between p-3 hover:bg-white/10 rounded-lg transition-all duration-200 text-left group"
              >
                <div className="flex-1">
                  <div className="text-gray-200 font-medium group-hover:text-white">
                    {model.name}
                  </div>
                  <div className="text-gray-400 text-sm mt-1 group-hover:text-gray-300">
                    {model.description}
                  </div>
                </div>
                {selectedModel === model.id && (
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