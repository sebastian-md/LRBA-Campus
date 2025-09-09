
import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import type { AppState, AppContextType } from '../types';
import { BADGES } from '../components/badges';

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialState: AppState = {
  scores: {},
  completedModules: new Set(),
  unlockedBadges: new Set(),
  totalScore: 0,
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const savedState = localStorage.getItem('lrbaCampusState');
      return savedState ? JSON.parse(savedState, (key, value) => {
        if (key === 'completedModules' || key === 'unlockedBadges') {
          return new Set(value);
        }
        return value;
      }) : initialState;
    } catch (error) {
      console.error("Could not load state from localStorage", error);
      return initialState;
    }
  });

  useEffect(() => {
    try {
      const serializedState = JSON.stringify(state, (key, value) => {
        if (value instanceof Set) {
          return [...value];
        }
        return value;
      });
      localStorage.setItem('lrbaCampusState', serializedState);
    } catch (error) {
      console.error("Could not save state to localStorage", error);
    }
  }, [state]);

  const checkAndUnlockBadges = useCallback((currentState: AppState) => {
    const newlyUnlocked = new Set<string>();
    BADGES.forEach(badge => {
      if (!currentState.unlockedBadges.has(badge.id) && badge.condition(currentState)) {
        newlyUnlocked.add(badge.id);
      }
    });

    if (newlyUnlocked.size > 0) {
      setState(prevState => ({
        ...prevState,
        unlockedBadges: new Set([...prevState.unlockedBadges, ...newlyUnlocked]),
      }));
       // Here you could trigger a notification for the unlocked badges
    }
  }, []);
  
  const completeModule = (moduleId: string, score: number) => {
    setState(prevState => {
      const newScores = { ...prevState.scores, [moduleId]: score };
      const newCompletedModules = new Set(prevState.completedModules).add(moduleId);
      // Fix: Add explicit types to reduce function arguments to prevent 'unknown' type errors.
      const newTotalScore = Object.values(newScores).reduce((acc: number, s: number) => acc + s, 0);

      const newState: AppState = {
        ...prevState,
        scores: newScores,
        completedModules: newCompletedModules,
        totalScore: newTotalScore
      };
      
      checkAndUnlockBadges(newState);
      return newState;
    });
  };

  const unlockBadge = (badgeId: string) => {
    setState(prevState => {
      if (prevState.unlockedBadges.has(badgeId)) return prevState;
      const newUnlockedBadges = new Set(prevState.unlockedBadges).add(badgeId);
      return { ...prevState, unlockedBadges: newUnlockedBadges };
    });
  };
  
  // Initial badge check on load
  useEffect(() => {
    checkAndUnlockBadges(state);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AppContext.Provider value={{ ...state, completeModule, unlockBadge }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};