import React from 'react';
import type { Badge } from '../types';
import { MODULES } from '../constants';

// Fix: Rewrote icon components using React.createElement to be compatible with a .ts file and avoid JSX parsing errors.
const BookIcon = (props: { className: string }) => React.createElement('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 6.253v11.494m-9-5.747h18" }));
const CheckCircleIcon = (props: { className: string }) => React.createElement('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }));
const StarIcon = (props: { className: string }) => React.createElement('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" }));
const PuzzleIcon = (props: { className: string }) => React.createElement('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" }));
const AcademicCapIcon = (props: { className: string }) => React.createElement('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, 
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 14l9-5-9-5-9 5 9 5z" }),
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" }),
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 14v6" })
);

export const BADGES: Badge[] = [
  {
    id: 'first_step',
    title: 'Primer Paso',
    description: 'Completa tu primer módulo.',
    // Fix: Use React.createElement instead of JSX for icon creation.
    icon: React.createElement(BookIcon, { className: "h-8 w-8 text-white" }),
    condition: (state) => state.completedModules.size >= 1,
  },
  {
    id: 'quiz_master',
    title: 'Maestro del Test',
    description: 'Consigue una puntuación perfecta en cualquier test.',
    icon: React.createElement(CheckCircleIcon, { className: "h-8 w-8 text-white" }),
    condition: (state) => Object.values(state.scores).some(score => score >= 30), // Assuming 3 questions, 10 pts each
  },
  {
    id: 'game_master',
    title: 'Maestro del Juego',
    description: 'Completa con éxito un juego interactivo.',
    icon: React.createElement(PuzzleIcon, { className: "h-8 w-8 text-white" }),
    condition: () => false, // This is unlocked manually from the game component
  },
  {
    id: 'high_scorer',
    title: 'Gran Puntuación',
    description: 'Alcanza una puntuación total de 100 puntos.',
    icon: React.createElement(StarIcon, { className: "h-8 w-8 text-white" }),
    condition: (state) => state.totalScore >= 100,
  },
  {
    id: 'campus_graduate',
    title: 'Graduado del Campus',
    description: 'Completa todos los módulos disponibles.',
    icon: React.createElement(AcademicCapIcon, { className: "h-8 w-8 text-white" }),
    condition: (state) => state.completedModules.size === MODULES.length,
  },
];