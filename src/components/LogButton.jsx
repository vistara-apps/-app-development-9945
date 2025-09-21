import React from 'react';
import { Droplets, Activity, Heart } from 'lucide-react';

export const LogButton = ({ 
  variant = "water", 
  onClick, 
  count = 0, 
  disabled = false 
}) => {
  const variants = {
    water: {
      icon: Droplets,
      color: "text-blue-600",
      bg: "bg-blue-50 hover:bg-blue-100",
      label: "Water",
      unit: "glasses"
    },
    steps: {
      icon: Activity,
      color: "text-green-600",
      bg: "bg-green-50 hover:bg-green-100",
      label: "Steps",
      unit: "k steps"
    },
    mood: {
      icon: Heart,
      color: "text-red-600",
      bg: "bg-red-50 hover:bg-red-100",
      label: "Mood",
      unit: "rating"
    }
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full p-4 rounded-md transition-base
        ${config.bg} ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
        flex flex-col items-center gap-2
      `}
    >
      <Icon className={`w-6 h-6 ${config.color}`} />
      <span className="text-sm font-medium text-text">{config.label}</span>
      <span className="text-xs text-muted">
        {count} {config.unit}
      </span>
    </button>
  );
};