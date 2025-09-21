import React from 'react';

export const FrameContainer = ({ children, className = "" }) => {
  return (
    <div className={`max-w-full px-4 py-6 min-h-screen bg-bg ${className}`}>
      <div className="max-w-md mx-auto">
        {children}
      </div>
    </div>
  );
};