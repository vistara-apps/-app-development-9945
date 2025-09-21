import React from 'react';
import { Lightbulb, Clock } from 'lucide-react';

export const DailyTipCard = ({ tip, timeEstimate = "2 min" }) => {
  return (
    <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-lg border border-primary/20">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          <Lightbulb className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-text mb-2">Today's Health Tip</h3>
          <p className="text-base leading-6 text-text mb-3">{tip}</p>
          <div className="flex items-center gap-1 text-sm text-muted">
            <Clock className="w-4 h-4" />
            <span>{timeEstimate} to complete</span>
          </div>
        </div>
      </div>
    </div>
  );
};