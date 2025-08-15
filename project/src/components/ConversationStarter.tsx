import React from 'react';

interface ConversationStarterProps {
  title: string;
  description?: string;
  onClick: () => void;
}

export function ConversationStarter({ title, description, onClick }: ConversationStarterProps) {
  return (
    <button
      onClick={onClick}
      className="p-6 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl text-left transition-all duration-200 group w-full backdrop-blur-sm"
    >
      <div className="space-y-2">
        <h3 className="text-gray-200 font-medium text-base group-hover:text-white">
          {title}
        </h3>
        {description && (
          <p className="text-gray-400 text-sm group-hover:text-gray-300">
            {description}
          </p>
        )}
      </div>
    </button>
  );
}