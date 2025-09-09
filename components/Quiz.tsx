
import React, { useState } from 'react';
import type { Question } from '../types';
import { useAppContext } from '../context/AppContext';

interface QuizProps {
  questions: Question[];
  moduleId: string;
}

const Quiz: React.FC<QuizProps> = ({ questions, moduleId }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState<{ correct: boolean; explanation: string } | null>(null);

  const { completeModule, completedModules } = useAppContext();
  const isCompleted = completedModules.has(moduleId);

  const handleAnswerSelect = (index: number) => {
    if (feedback) return;
    setSelectedAnswer(index);
    const isCorrect = index === questions[currentQuestionIndex].correctAnswer;
    setFeedback({
      correct: isCorrect,
      explanation: questions[currentQuestionIndex].explanation,
    });
    if (isCorrect) {
      setScore(prev => prev + 10);
    }
  };

  const handleNextQuestion = () => {
    setFeedback(null);
    setSelectedAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowResult(true);
      if (!isCompleted) {
        completeModule(moduleId, score);
      }
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setFeedback(null);
  };
  
  if (isCompleted && !showResult) {
      setShowResult(true);
  }

  if (showResult) {
    return (
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl text-center border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Quiz Completado</h3>
        <p className="text-lg text-cyan-400 mb-6">Tu puntuación final: {score} / {questions.length * 10}</p>
        <button
          onClick={restartQuiz}
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-lg transition-colors"
        >
          Reintentar
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700">
      <div className="mb-4">
        <p className="text-sm text-gray-400">Pregunta {currentQuestionIndex + 1} de {questions.length}</p>
        <h3 className="text-xl font-semibold text-white mt-1">{currentQuestion.question}</h3>
      </div>
      <div className="space-y-3">
        {currentQuestion.options.map((option, index) => {
          let buttonClass = "w-full text-left p-4 rounded-lg transition-all duration-200 border-2 ";
          if (feedback) {
            if (index === currentQuestion.correctAnswer) {
              buttonClass += "bg-green-800 border-green-500 text-white";
            } else if (index === selectedAnswer) {
              buttonClass += "bg-red-800 border-red-500 text-white";
            } else {
                 buttonClass += "bg-gray-700 border-gray-600 text-gray-400";
            }
          } else {
            if (index === selectedAnswer) {
                buttonClass += "bg-cyan-800 border-cyan-500 text-white";
            } else {
                buttonClass += "bg-gray-700 hover:bg-gray-600 border-gray-600 hover:border-cyan-500 text-gray-200";
            }
          }

          return (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              disabled={!!feedback}
              className={buttonClass}
            >
              {option}
            </button>
          );
        })}
      </div>
      {feedback && (
        <div className={`mt-6 p-4 rounded-lg ${feedback.correct ? 'bg-green-900 border border-green-700' : 'bg-red-900 border border-red-700'}`}>
          <h4 className="font-bold text-lg mb-2">{feedback.correct ? "¡Correcto!" : "Incorrecto"}</h4>
          <p className="text-sm">{feedback.explanation}</p>
        </div>
      )}
      <div className="mt-6 text-right">
        <button
          onClick={handleNextQuestion}
          disabled={!feedback}
          className="bg-cyan-600 disabled:bg-gray-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-lg transition-colors"
        >
          {currentQuestionIndex < questions.length - 1 ? 'Siguiente' : 'Finalizar'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
