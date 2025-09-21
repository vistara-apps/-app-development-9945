import { useState, useEffect } from 'react';

export const useHealthData = () => {
  const [healthData, setHealthData] = useState({
    waterCount: 0,
    stepsCount: 0,
    moodRating: 0,
    streak: 0,
    lastLogDate: null
  });

  const [unlockedFeatures, setUnlockedFeatures] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('healthwise-data');
    const savedFeatures = localStorage.getItem('healthwise-features');
    
    if (savedData) {
      const parsed = JSON.parse(savedData);
      const today = new Date().toDateString();
      
      // Reset daily metrics if it's a new day
      if (parsed.lastLogDate !== today) {
        setHealthData({
          ...parsed,
          waterCount: 0,
          stepsCount: 0,
          moodRating: 0,
          lastLogDate: today
        });
      } else {
        setHealthData(parsed);
      }
    }

    if (savedFeatures) {
      setUnlockedFeatures(JSON.parse(savedFeatures));
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('healthwise-data', JSON.stringify(healthData));
  }, [healthData]);

  useEffect(() => {
    localStorage.setItem('healthwise-features', JSON.stringify(unlockedFeatures));
  }, [unlockedFeatures]);

  const logWater = () => {
    setHealthData(prev => ({
      ...prev,
      waterCount: prev.waterCount + 1,
      lastLogDate: new Date().toDateString()
    }));
  };

  const logSteps = () => {
    setHealthData(prev => ({
      ...prev,
      stepsCount: prev.stepsCount + 1,
      lastLogDate: new Date().toDateString()
    }));
  };

  const logMood = (rating) => {
    setHealthData(prev => ({
      ...prev,
      moodRating: rating,
      lastLogDate: new Date().toDateString()
    }));
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    if (healthData.lastLogDate !== today && (healthData.waterCount > 0 || healthData.stepsCount > 0 || healthData.moodRating > 0)) {
      setHealthData(prev => ({
        ...prev,
        streak: prev.streak + 1
      }));
    }
  };

  const unlockFeature = (featureId) => {
    setUnlockedFeatures(prev => [...prev, featureId]);
  };

  return {
    healthData,
    unlockedFeatures,
    logWater,
    logSteps,
    logMood,
    updateStreak,
    unlockFeature
  };
};