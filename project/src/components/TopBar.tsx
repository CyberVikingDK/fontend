import React from 'react';
import { Menu } from 'lucide-react';
import { ModelDropdown } from './ModelDropdown';
import { VisibilityDropdown } from './VisibilityDropdown';

interface TopBarProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
  selectedModel: string;
  onModelChange: (modelId: string) => void;
  selectedVisibility: string;
  onVisibilityChange: (visibilityId: string) => void;
}

export function TopBar({ 
  onToggleSidebar, 
  isSidebarOpen, 
  selectedModel, 
  onModelChange, 
  selectedVisibility, 
  onVisibilityChange 
}: TopBarProps) {
  return (
    <div className="h-16 bg-[#09090B] border-b border-gray-800 flex items-center justify-between px-6">
      {/* Left - Logo */}
      <div className="flex items-center">
        {!isSidebarOpen && (
          <button
            onClick={onToggleSidebar}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm mr-4"
          >
            <Menu size={20} />
          </button>
        )}
        <h1 className="text-xl font-bold text-white">Chatbot</h1>
      </div>

      {/* Center - Controls */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <ModelDropdown 
            selectedModel={selectedModel}
            onModelChange={onModelChange}
          />
          <VisibilityDropdown 
            selectedVisibility={selectedVisibility}
            onVisibilityChange={onVisibilityChange}
          />
        </div>
      </div>

      {/* Right - Deploy Button ** removed *** */}
    </div>
  );
}