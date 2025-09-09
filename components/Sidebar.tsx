
import React from 'react';
import type { ViewType } from '../types';

interface SidebarProps {
  onNavigate: (view: ViewType) => void;
}

const NavIcon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="mr-3 text-cyan-400">{children}</span>
);

const NavItem: React.FC<{ children: React.ReactNode; onClick: () => void; }> = ({ children, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center w-full px-4 py-3 text-left text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors duration-200"
  >
    {children}
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ onNavigate }) => {
  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-700 flex-shrink-0 p-4 flex flex-col">
      <div className="flex items-center mb-8">
        <div className="p-2 bg-cyan-500 rounded-lg mr-3">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" />
             </svg>
        </div>
        <h1 className="text-xl font-bold text-white">LRBA Campus</h1>
      </div>
      <nav className="flex flex-col space-y-2">
        <NavItem onClick={() => onNavigate({ type: 'dashboard' })}>
          <NavIcon>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
          </NavIcon>
          Módulos
        </NavItem>
        <NavItem onClick={() => onNavigate({ type: 'glossary' })}>
          <NavIcon>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm3 1h8v2H6V6zm0 4h8v2H6v-2zm0 4h5v2H6v-2z" clipRule="evenodd" /></svg>
          </NavIcon>
          Glosario
        </NavItem>
         <NavItem onClick={() => onNavigate({ type: 'simulator' })}>
          <NavIcon>
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
          </NavIcon>
          Simulador
        </NavItem>
        <NavItem onClick={() => onNavigate({ type: 'games' })}>
          <NavIcon>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M11 17a1 1 0 001.447.894l4-2A1 1 0 0017 15V5a1 1 0 00-.553-.894l-4-2A1 1 0 0011 3v14zM4 5a1 1 0 00-1 1v10a1 1 0 001 1h5V5H4z" /></svg>
          </NavIcon>
          Juegos
        </NavItem>
        <NavItem onClick={() => onNavigate({ type: 'progress' })}>
          <NavIcon>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" /></svg>
          </NavIcon>
          Progreso
        </NavItem>
      </nav>
    </aside>
  );
};

export default Sidebar;
