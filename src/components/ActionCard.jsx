import React from 'react';

export const ActionCard = ({ 
  children, 
  variant = "default", 
  onClick, 
  className = "" 
}) => {
  const baseClasses = "bg-surface rounded-lg p-lg shadow-card transition-base";
  const variantClasses = {
    default: "border border-gray-200 hover:shadow-lg",
    active: "border-2 border-primary bg-primary/5"
  };

  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};