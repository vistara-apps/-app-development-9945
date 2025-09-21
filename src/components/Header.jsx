import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Heart } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-surface shadow-sm border-b border-gray-200 mb-lg">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Heart className="w-6 h-6 text-primary" />
          <h1 className="text-lg font-semibold text-text">HealthWise</h1>
        </div>
        <ConnectButton />
      </div>
    </header>
  );
};