import React from 'react';

export function WelcomeMessage() {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <h1 className="text-5xl font-bold text-white mb-4">
        Hello there!
      </h1>
      <p className="text-xl text-gray-400 mb-12">
        How can I help you today?
      </p>
    </div>
  );
}