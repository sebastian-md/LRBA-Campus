
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { BADGES } from './badges';
import { MODULES } from '../constants';

const Progress: React.FC = () => {
  const { completedModules, unlockedBadges, totalScore } = useAppContext();

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-4 text-white">Tu Progreso</h1>
      <p className="text-lg text-gray-400 mb-8">
        Aquí puedes ver tus logros y módulos completados en el campus.
      </p>

      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-8">
        <h2 className="text-2xl font-bold text-white mb-4">Resumen</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
                <div className="text-cyan-400 text-4xl font-bold">{completedModules.size} / {MODULES.length}</div>
                <div className="text-gray-400 text-sm mt-1">Módulos Completados</div>
            </div>
            <div>
                <div className="text-cyan-400 text-4xl font-bold">{unlockedBadges.size} / {BADGES.length}</div>
                <div className="text-gray-400 text-sm mt-1">Insignias Obtenidas</div>
            </div>
            <div>
                <div className="text-cyan-400 text-4xl font-bold">{totalScore}</div>
                <div className="text-gray-400 text-sm mt-1">Puntuación Total</div>
            </div>
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-6">Insignias Desbloqueadas</h2>
        {BADGES.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {BADGES.map((badge) => {
              const isUnlocked = unlockedBadges.has(badge.id);
              return (
                <div key={badge.id} className={`p-4 rounded-lg text-center transition-opacity ${isUnlocked ? 'bg-gray-700 opacity-100' : 'bg-gray-900 opacity-40'}`}>
                  <div className={`mx-auto h-16 w-16 flex items-center justify-center rounded-full mb-3 ${isUnlocked ? 'bg-cyan-500' : 'bg-gray-600'}`}>
                    {React.cloneElement(badge.icon, { className: 'h-8 w-8 text-white' })}
                  </div>
                  <h3 className="font-bold text-white">{badge.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">{badge.description}</p>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-gray-400 text-center">No hay insignias disponibles.</p>
        )}
      </div>
    </div>
  );
};

export default Progress;
