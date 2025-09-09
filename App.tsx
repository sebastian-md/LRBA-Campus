
import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ModuleView from './components/ModuleView';
import Dashboard from './components/Dashboard';
import Glossary from './components/Glossary';
import Games from './components/Games';
import Progress from './components/Progress';
import ScaffoldSimulator from './components/ScaffoldSimulator';
import { MODULES } from './constants';
import type { ViewType } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>({ type: 'dashboard' });

  const renderContent = () => {
    switch (currentView.type) {
      case 'dashboard':
        return <Dashboard onSelectModule={(id) => setCurrentView({ type: 'module', id })} />;
      case 'module':
        const module = MODULES.find((m) => m.id === currentView.id);
        return module ? <ModuleView module={module} /> : <Dashboard onSelectModule={(id) => setCurrentView({ type: 'module', id })} />;
      case 'glossary':
        return <Glossary />;
      case 'games':
        return <Games />;
      case 'progress':
          return <Progress />;
      case 'simulator':
          return <ScaffoldSimulator />;
      default:
        return <Dashboard onSelectModule={(id) => setCurrentView({ type: 'module', id })} />;
    }
  };

  return (
    <AppProvider>
      <div className="flex h-screen bg-gray-900 text-gray-200 font-sans">
        <Sidebar onNavigate={setCurrentView} />
        <div className="flex flex-col flex-1">
          <Header />
          <main className="flex-1 p-6 lg:p-10 overflow-y-auto bg-gray-800">
            {renderContent()}
          </main>
        </div>
      </div>
    </AppProvider>
  );
};

export default App;
