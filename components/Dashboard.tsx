
import React from 'react';
import { MODULES } from '../constants';
import { useAppContext } from '../context/AppContext';

interface DashboardProps {
  onSelectModule: (id: string) => void;
}

const ModuleCard: React.FC<{ module: typeof MODULES[0]; onSelect: () => void; isCompleted: boolean }> = ({ module, onSelect, isCompleted }) => (
  <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-cyan-500 transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
    <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold text-white mb-2">{module.title}</h3>
        {isCompleted && (
            <span className="bg-green-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">Completado</span>
        )}
    </div>
    <p className="text-gray-400 mb-4 h-20 overflow-hidden">{module.summary}</p>
    <button onClick={onSelect} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
      Empezar Módulo
    </button>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ onSelectModule }) => {
  const { completedModules } = useAppContext();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2 text-white">Bienvenido al Campus LRBA</h1>
      <p className="text-lg text-gray-400 mb-8">Selecciona un módulo para empezar a aprender.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MODULES.map(module => (
          <ModuleCard 
            key={module.id} 
            module={module} 
            onSelect={() => onSelectModule(module.id)}
            isCompleted={completedModules.has(module.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
