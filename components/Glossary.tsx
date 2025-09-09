
import React, { useState } from 'react';
import { GLOSSARY_TERMS } from '../constants';

const Glossary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = GLOSSARY_TERMS.filter(
    (item) =>
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => a.term.localeCompare(b.term));

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-4 text-white">Glosario de Términos</h1>
      <p className="text-lg text-gray-400 mb-8">
        Busca definiciones de los conceptos clave de LRBA.
      </p>

      <div className="mb-8">
        <input
          type="text"
          placeholder="Buscar un término..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>

      <div className="space-y-4">
        {filteredTerms.length > 0 ? (
          filteredTerms.map((item) => (
            <div key={item.term} className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-bold text-cyan-400">{item.term}</h3>
              <p className="mt-2 text-gray-300">{item.definition}</p>
            </div>
          ))
        ) : (
          <div className="text-center py-10 bg-gray-800 rounded-lg">
            <p className="text-gray-400">No se encontraron términos para "{searchTerm}".</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Glossary;
