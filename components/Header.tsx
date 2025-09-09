
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { MODULES } from '../constants';

const Header: React.FC = () => {
  const { completedModules, totalScore } = useAppContext();
  const totalModules = MODULES.length;
  const progress = totalModules > 0 ? (completedModules.size / totalModules) * 100 : 0;

  return (
    <header className="flex-shrink-0 bg-gray-900 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
      <div className="flex-1">
        <h2 className="text-lg font-semibold text-white">Progreso General</h2>
        <div className="w-full bg-gray-700 rounded-full h-2.5 mt-2">
          <div
            className="bg-cyan-500 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      <div className="ml-6 text-right">
        <div className="text-sm text-gray-400">Puntuación Total</div>
        <div className="text-2xl font-bold text-cyan-400">{totalScore} pts</div>
      </div>
    </header>
  );
};

export default Header;
