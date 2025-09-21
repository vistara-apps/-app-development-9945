import React, { useState } from 'react';
import { Lock, Star, Zap } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export const PremiumFeatures = ({ onUnlock }) => {
  const [unlocking, setUnlocking] = useState(false);
  const { createSession } = usePaymentContext();

  const handleUnlock = async (feature) => {
    setUnlocking(true);
    try {
      await createSession();
      onUnlock(feature);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setUnlocking(false);
    }
  };

  const features = [
    {
      id: 'advanced-insights',
      name: 'Advanced Insights',
      description: 'Detailed health analytics and personalized recommendations',
      price: '$2',
      icon: Star
    },
    {
      id: 'custom-plans',
      name: 'Custom Health Plans',
      description: '21-day personalized health challenges and programs',
      price: '$5',
      icon: Zap
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-text flex items-center gap-2">
        <Lock className="w-5 h-5 text-accent" />
        Premium Features
      </h3>
      
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <div key={feature.id} className="bg-surface rounded-lg p-4 border border-gray-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-5 h-5 text-accent" />
                  <h4 className="font-medium text-text">{feature.name}</h4>
                </div>
                <p className="text-sm text-muted mb-3">{feature.description}</p>
                <button
                  onClick={() => handleUnlock(feature.id)}
                  disabled={unlocking}
                  className="bg-accent text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-accent/90 transition-base disabled:opacity-50"
                >
                  {unlocking ? 'Processing...' : `Unlock for ${feature.price}`}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};