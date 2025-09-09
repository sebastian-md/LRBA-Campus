import type React from 'react';

export interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ContentBlock {
  type: 'paragraph' | 'code' | 'image' | 'list' | 'subtitle' | 'table';
  text?: string | string[];
  headers?: string[];
  rows?: string[][];
  imageUrl?: string;
  caption?: string;
}

export interface Module {
  id: string;
  title: string;
  summary: string;
  content: ContentBlock[];
  quiz: Question[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  // Fix: Use React.ReactElement instead of JSX.Element to avoid namespace errors in a .ts file.
  icon: React.ReactElement;
  condition: (state: AppState) => boolean;
}

export interface AppState {
  scores: Record<string, number>;
  completedModules: Set<string>;
  unlockedBadges: Set<string>;
  totalScore: number;
}

export interface AppContextType extends AppState {
  completeModule: (moduleId: string, score: number) => void;
  unlockBadge: (badgeId: string) => void;
}

export type ViewType = 
  | { type: 'dashboard' }
  | { type: 'module'; id: string }
  | { type: 'glossary' }
  | { type: 'games' }
  | { type: 'progress' }
  | { type: 'simulator' };

export interface GlossaryTerm {
    term: string;
    definition: string;
}

export interface MatchingPair {
    term: string;
    definition: string;
}

export interface OrderItem {
    id: number;
    text: string;
}