import React, { useState } from 'react';
import { FrameContainer } from './components/FrameContainer';
import { Header } from './components/Header';
import { ActionCard } from './components/ActionCard';
import { LogButton } from './components/LogButton';
import { DailyTipCard } from './components/DailyTipCard';
import { ProgressSummary } from './components/ProgressSummary';
import { PremiumFeatures } from './components/PremiumFeatures';
import { useHealthData } from './hooks/useHealthData';
import { getRandomTip } from './data/healthTips';
import { Smile, Meh, Frown } from 'lucide-react';

function App() {
  const {
    healthData,
    unlockedFeatures,
    logWater,
    logSteps,
    logMood,
    unlockFeature
  } = useHealthData();

  const [showMoodSelector, setShowMoodSelector] = useState(false);
  const todaysTip = getRandomTip();

  const handleMoodSelect = (rating) => {
    logMood(rating);
    setShowMoodSelector(false);
  };

  const moodOptions = [
    { rating: 5, icon: Smile, label: "Great", color: "text-green-600" },
    { rating: 3, icon: Meh, label: "Okay", color: "text-yellow-600" },
    { rating: 1, icon: Frown, label: "Poor", color: "text-red-600" }
  ];

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <FrameContainer>
        <div className="space-y-lg">
          {/* Daily Tip Section */}
          <DailyTipCard 
            tip={todaysTip.tip}
            timeEstimate={todaysTip.timeEstimate}
          />

          {/* Quick Actions */}
          <ActionCard>
            <h3 className="text-lg font-semibold text-text mb-4">Quick Log</h3>
            
            {!showMoodSelector ? (
              <div className="grid grid-cols-3 gap-md">
                <LogButton
                  variant="water"
                  count={healthData.waterCount}
                  onClick={logWater}
                />
                <LogButton
                  variant="steps"
                  count={healthData.stepsCount}
                  onClick={logSteps}
                />
                <LogButton
                  variant="mood"
                  count={healthData.moodRating}
                  onClick={() => setShowMoodSelector(true)}
                />
              </div>
            ) : (
              <div className="space-y-4">
                <h4 className="text-base font-medium text-text text-center">How are you feeling?</h4>
                <div className="grid grid-cols-3 gap-md">
                  {moodOptions.map((mood) => {
                    const Icon = mood.icon;
                    return (
                      <button
                        key={mood.rating}
                        onClick={() => handleMoodSelect(mood.rating)}
                        className="flex flex-col items-center gap-2 p-4 rounded-md bg-gray-50 hover:bg-gray-100 transition-base"
                      >
                        <Icon className={`w-8 h-8 ${mood.color}`} />
                        <span className="text-sm font-medium text-text">{mood.label}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setShowMoodSelector(false)}
                  className="w-full text-sm text-muted hover:text-text transition-base"
                >
                  Cancel
                </button>
              </div>
            )}
          </ActionCard>

          {/* Progress Summary */}
          <ProgressSummary
            waterCount={healthData.waterCount}
            stepsCount={healthData.stepsCount}
            moodRating={healthData.moodRating}
            streak={healthData.streak}
          />

          {/* Premium Features */}
          {unlockedFeatures.length === 0 && (
            <ActionCard>
              <PremiumFeatures onUnlock={unlockFeature} />
            </ActionCard>
          )}

          {/* Unlocked Premium Content */}
          {unlockedFeatures.includes('advanced-insights') && (
            <ActionCard variant="active">
              <h3 className="text-lg font-semibold text-text mb-4">Advanced Insights</h3>
              <div className="space-y-3">
                <div className="bg-primary/10 rounded-md p-3">
                  <p className="text-sm text-text">
                    <strong>Hydration Pattern:</strong> You tend to drink more water in the morning. 
                    Try setting reminders for afternoon hydration.
                  </p>
                </div>
                <div className="bg-accent/10 rounded-md p-3">
                  <p className="text-sm text-text">
                    <strong>Activity Insight:</strong> Your step count correlates with better mood ratings. 
                    Consider a short walk when feeling low.
                  </p>
                </div>
              </div>
            </ActionCard>
          )}

          {unlockedFeatures.includes('custom-plans') && (
            <ActionCard variant="active">
              <h3 className="text-lg font-semibold text-text mb-4">21-Day Hydration Challenge</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Progress</span>
                  <span className="text-sm font-medium text-text">Day 3 of 21</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full w-1/7"></div>
                </div>
                <p className="text-sm text-text">
                  Goal: Drink 8 glasses of water daily for 21 days to build a lasting hydration habit.
                </p>
              </div>
            </ActionCard>
          )}
        </div>
      </FrameContainer>
    </div>
  );
}

export default App;