import React from 'react';
import { TrendingUp, Target, Calendar } from 'lucide-react';

export const ProgressSummary = ({ waterCount, stepsCount, moodRating, streak = 0 }) => {
  const goals = {
    water: 8,
    steps: 10,
    mood: 5
  };

  const getProgressPercentage = (current, goal) => {
    return Math.min((current / goal) * 100, 100);
  };

  return (
    <div className="bg-surface rounded-lg p-lg shadow-card">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-text">Today's Progress</h3>
      </div>
      
      <div className="space-y-4">
        {/* Water Progress */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-muted">Water</span>
            <span className="text-sm font-medium text-text">{waterCount}/{goals.water}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${getProgressPercentage(waterCount, goals.water)}%` }}
            ></div>
          </div>
        </div>

        {/* Steps Progress */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-muted">Steps (k)</span>
            <span className="text-sm font-medium text-text">{stepsCount}/{goals.steps}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${getProgressPercentage(stepsCount, goals.steps)}%` }}
            ></div>
          </div>
        </div>

        {/* Mood Progress */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-muted">Mood</span>
            <span className="text-sm font-medium text-text">{moodRating}/{goals.mood}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-red-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${getProgressPercentage(moodRating, goals.mood)}%` }}
            ></div>
          </div>
        </div>

        {/* Streak */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted">Current Streak</span>
          </div>
          <span className="text-lg font-bold text-accent">{streak} days</span>
        </div>
      </div>
    </div>
  );
};