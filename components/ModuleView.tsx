
import React from 'react';
import type { Module, ContentBlock } from '../types';
import Quiz from './Quiz';
import { useAppContext } from '../context/AppContext';

interface ModuleViewProps {
  module: Module;
}

const ContentRenderer: React.FC<{ block: ContentBlock }> = ({ block }) => {
  switch (block.type) {
    case 'paragraph':
      return <p className="mb-4 text-gray-300 leading-relaxed">{block.text}</p>;
    case 'subtitle':
      return <h2 className="text-2xl font-bold text-cyan-400 mt-6 mb-3">{block.text}</h2>;
    case 'list':
      if (Array.isArray(block.text)) {
        return (
          <ul className="list-disc list-inside mb-4 pl-4 text-gray-300 space-y-2">
            {block.text.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        );
      }
      return null;
    case 'code':
      return <pre className="bg-gray-900 text-cyan-300 p-4 rounded-lg my-4 overflow-x-auto"><code>{block.text}</code></pre>;
    case 'image':
      return (
        <figure className="my-6">
          <img src={block.imageUrl} alt={block.caption || 'Module image'} className="max-w-full mx-auto rounded-lg shadow-lg" />
          {block.caption && <figcaption className="text-center text-gray-500 mt-2 text-sm">{block.caption}</figcaption>}
        </figure>
      );
    default:
      return null;
  }
};

const ModuleView: React.FC<ModuleViewProps> = ({ module }) => {
  const { completedModules } = useAppContext();
  const isCompleted = completedModules.has(module.id);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-4 text-white tracking-tight">{module.title}</h1>
      <p className="text-lg text-gray-400 italic mb-8">{module.summary}</p>

      <div className="prose prose-invert max-w-none bg-gray-800 p-8 rounded-xl border border-gray-700">
        {module.content.map((block, index) => (
          <ContentRenderer key={index} block={block} />
        ))}
      </div>
      
      <div className="mt-12">
        <h2 className="text-3xl font-bold mb-6 text-white text-center">Test de Autoevaluación</h2>
        {isCompleted && (
            <div className="bg-green-900 border border-green-700 text-green-300 px-4 py-3 rounded-lg relative mb-6 text-center" role="alert">
              <strong className="font-bold">¡Felicidades!</strong>
              <span className="block sm:inline"> Ya has completado el test para este módulo.</span>
            </div>
        )}
        <Quiz questions={module.quiz} moduleId={module.id} />
      </div>
    </div>
  );
};

export default ModuleView;
