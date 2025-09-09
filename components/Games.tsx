
import React, { useState, useEffect } from 'react';
import { MATCHING_GAME_PAIRS, ORDERING_GAME_ITEMS } from '../constants';
import type { MatchingPair, OrderItem } from '../types';
import { useAppContext } from '../context/AppContext';

// Utility to shuffle an array
const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const MatchingGame: React.FC = () => {
  const [terms, setTerms] = useState<MatchingPair[]>([]);
  const [definitions, setDefinitions] = useState<MatchingPair[]>([]);
  const [selectedTerm, setSelectedTerm] = useState<MatchingPair | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Set<string>>(new Set());
  const [incorrectPair, setIncorrectPair] = useState<[string, string] | null>(null);
  const { unlockBadge } = useAppContext();

  useEffect(() => {
    resetGame();
  }, []);
  
  const resetGame = () => {
    setTerms(shuffleArray(MATCHING_GAME_PAIRS));
    setDefinitions(shuffleArray(MATCHING_GAME_PAIRS));
    setSelectedTerm(null);
    setMatchedPairs(new Set());
    setIncorrectPair(null);
  };

  const handleTermClick = (term: MatchingPair) => {
    if (matchedPairs.has(term.term)) return;
    setSelectedTerm(term);
    setIncorrectPair(null);
  };

  const handleDefinitionClick = (def: MatchingPair) => {
    if (!selectedTerm || matchedPairs.has(def.term)) return;

    if (selectedTerm.term === def.term) {
      setMatchedPairs(prev => new Set(prev).add(selectedTerm.term));
      setSelectedTerm(null);
      if (matchedPairs.size + 1 === MATCHING_GAME_PAIRS.length) {
        unlockBadge('game_master');
      }
    } else {
      setIncorrectPair([selectedTerm.term, def.term]);
      setTimeout(() => setIncorrectPair(null), 1000);
    }
  };
  
  const isGameWon = matchedPairs.size === MATCHING_GAME_PAIRS.length;

  return (
    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
      <h3 className="text-2xl font-bold text-white mb-4">Juego de Coincidencias</h3>
      <p className="text-gray-400 mb-6">Empareja cada concepto con su definición correcta.</p>
      
      {isGameWon && <div className="text-center p-4 bg-green-900 rounded-lg text-green-300 mb-4">¡Felicidades, has completado el juego!</div>}

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 space-y-2">
          {terms.map(item => (
            <button key={item.term} onClick={() => handleTermClick(item)}
              className={`w-full p-3 text-left rounded transition-colors ${
                matchedPairs.has(item.term) ? 'bg-green-700 text-white cursor-not-allowed' :
                selectedTerm?.term === item.term ? 'bg-cyan-600 ring-2 ring-cyan-400' :
                incorrectPair && incorrectPair[0] === item.term ? 'bg-red-700' : 'bg-gray-700 hover:bg-gray-600'
              }`}>
              {item.term}
            </button>
          ))}
        </div>
        <div className="flex-1 space-y-2">
          {definitions.map(item => (
             <button key={item.definition} onClick={() => handleDefinitionClick(item)}
              className={`w-full p-3 text-left rounded transition-colors ${
                matchedPairs.has(item.term) ? 'bg-green-700 text-white cursor-not-allowed' :
                !selectedTerm ? 'bg-gray-700 cursor-not-allowed' :
                incorrectPair && incorrectPair[1] === item.term ? 'bg-red-700' : 'bg-gray-700 hover:bg-gray-600'
              }`} disabled={!selectedTerm}>
              {item.definition}
            </button>
          ))}
        </div>
      </div>
      <div className="text-center mt-6">
          <button onClick={resetGame} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded">Reiniciar Juego</button>
      </div>
    </div>
  );
};


const Games: React.FC = () => {
    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-extrabold mb-4 text-white">Juegos Interactivos</h1>
            <p className="text-lg text-gray-400 mb-8">
                ¡Pon a prueba tus conocimientos de una manera divertida!
            </p>
            <div className="space-y-8">
                <MatchingGame />
            </div>
        </div>
    );
}

export default Games;
