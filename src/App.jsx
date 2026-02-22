import { useState, useEffect } from 'react';
import { questionsData } from './data/questions';

const levels = [
  { id: 10, amount: '500.000 €' },
  { id: 9, amount: '100.000 €' },
  { id: 8, amount: '50.000 €' },
  { id: 7, amount: '25.000 €' },
  { id: 6, amount: '10.000 €' },
  { id: 5, amount: '5.000 €', safe: true },
  { id: 4, amount: '1.000 €' },
  { id: 3, amount: '500 €' },
  { id: 2, amount: '200 €' },
  { id: 1, amount: '100 €' },
];

function App() {
  const [gameState, setGameState] = useState('start'); // start, playing, won, lost
  const [currentLevel, setCurrentLevel] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [prize, setPrize] = useState('0 €');

  const startGame = () => {
    const shuffled = [...questionsData].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 10).map(q => {
      const answers = q.answers.map((text, index) => ({ text, correct: index === q.correct }));
      return {
        ...q,
        shuffledAnswers: answers.sort(() => 0.5 - Math.random())
      };
    });
    setQuestions(selected);
    setCurrentLevel(0);
    setGameState('playing');
    setPrize('0 €');
  };

  if (gameState === 'start') {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
        <h1 className="text-5xl font-bold mb-8 text-center text-yellow-500">Tko želi biti milijunaš?</h1>
        <button 
          onClick={startGame}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full text-2xl transition-all transform hover:scale-105"
        >
          Pokreni igru
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-4">
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          {/* Question area will go here */}
          <div className="bg-slate-800 p-8 rounded-lg shadow-xl mb-8">
            <h2 className="text-2xl mb-6">{questions[currentLevel]?.question}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {questions[currentLevel]?.shuffledAnswers.map((answer, index) => (
                <button 
                  key={index}
                  className="bg-slate-700 hover:bg-slate-600 p-4 rounded text-left border border-slate-600 transition-colors"
                >
                  <span className="text-yellow-500 font-bold mr-2">{String.fromCharCode(65 + index)}:</span>
                  {answer.text}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full md:w-64 bg-slate-800 p-4 rounded-lg shadow-xl">
          <div className="space-y-1">
            {levels.map((level) => (
              <div 
                key={level.id}
                className={`flex justify-between p-2 rounded ${
                  level.id === currentLevel + 1 ? 'bg-yellow-600 font-bold' : ''
                } ${level.safe ? 'text-blue-400' : ''}`}
              >
                <span>{level.id}</span>
                <span>{level.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
