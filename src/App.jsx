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
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answerStatus, setAnswerStatus] = useState(null); // 'checking', 'correct', 'wrong'
  const [isGameOver, setIsGameOver] = useState(false);
  const [lifelines, setLifelines] = useState({ fiftyFifty: true, skip: true, replace: true });
  const [hiddenAnswers, setHiddenAnswers] = useState([]);
  const [questionPool, setQuestionPool] = useState([]);

  useEffect(() => {
    const savedGame = localStorage.getItem('millionaire-game');
    if (savedGame) {
      const parsed = JSON.parse(savedGame);
      setGameState(parsed.gameState);
      setCurrentLevel(parsed.currentLevel);
      setQuestions(parsed.questions);
      setPrize(parsed.prize);
      setLifelines(parsed.lifelines);
      setQuestionPool(parsed.questionPool);
      setIsGameOver(parsed.isGameOver);
    }
  }, []);

  useEffect(() => {
    if (gameState === 'playing') {
      const stateToSave = {
        gameState,
        currentLevel,
        questions,
        prize,
        lifelines,
        questionPool,
        isGameOver
      };
      localStorage.setItem('millionaire-game', JSON.stringify(stateToSave));
    } else if (gameState === 'start') {
      localStorage.removeItem('millionaire-game');
    }
  }, [gameState, currentLevel, questions, prize, lifelines, questionPool, isGameOver]);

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
    setQuestionPool(shuffled.slice(10));
    setCurrentLevel(0);
    setGameState('playing');
    setPrize('0 €');
    setSelectedAnswer(null);
    setAnswerStatus(null);
    setIsGameOver(false);
    setLifelines({ fiftyFifty: true, skip: true, replace: true });
    setHiddenAnswers([]);
  };

  const handleReplace = () => {
    if (!lifelines.replace || selectedAnswer !== null || isGameOver) return;
    
    const newQuestionData = questionPool[0];
    const answers = newQuestionData.answers.map((text, index) => ({ text, correct: index === newQuestionData.correct }));
    const newQuestion = {
      ...newQuestionData,
      shuffledAnswers: answers.sort(() => 0.5 - Math.random())
    };

    const updatedQuestions = [...questions];
    updatedQuestions[currentLevel] = newQuestion;
    
    setQuestions(updatedQuestions);
    setQuestionPool(prev => prev.slice(1));
    setLifelines(prev => ({ ...prev, replace: false }));
    setHiddenAnswers([]);
  };

  const handleQuit = () => {
    if (selectedAnswer !== null || isGameOver) return;
    if (window.confirm('Jeste li sigurni da želite odustati?')) {
      const quitPrize = currentLevel > 0 ? levels[10 - currentLevel].amount : '0 €';
      setPrize(quitPrize);
      setGameState('lost');
      localStorage.removeItem('millionaire-game');
    }
  };

  const handleFiftyFifty = () => {
    if (!lifelines.fiftyFifty || selectedAnswer !== null || isGameOver) return;
    
    const currentQuestion = questions[currentLevel];
    const wrongAnswers = currentQuestion.shuffledAnswers
      .map((a, i) => ({ ...a, originalIndex: i }))
      .filter(a => !a.correct);
    
    const toHide = wrongAnswers
      .sort(() => 0.5 - Math.random())
      .slice(0, 2)
      .map(a => a.originalIndex);
    
    setHiddenAnswers(toHide);
    setLifelines(prev => ({ ...prev, fiftyFifty: false }));
  };

  const handleSkip = () => {
    if (!lifelines.skip || selectedAnswer !== null || isGameOver) return;
    
    setLifelines(prev => ({ ...prev, skip: false }));
    if (currentLevel === 9) {
      setGameState('won');
      setPrize(levels[0].amount);
    } else {
      setCurrentLevel(prev => prev + 1);
      setHiddenAnswers([]);
    }
  };

  const handleAnswer = (answer, index) => {
    if (selectedAnswer !== null || isGameOver) return;

    setSelectedAnswer(index);
    setAnswerStatus('checking');

    setTimeout(() => {
      if (answer.correct) {
        setAnswerStatus('correct');
        setTimeout(() => {
          if (currentLevel === 9) {
            setGameState('won');
            setPrize(levels[0].amount);
          } else {
            setCurrentLevel(prev => prev + 1);
            setSelectedAnswer(null);
            setAnswerStatus(null);
          }
        }, 1500);
      } else {
        setAnswerStatus('wrong');
        setIsGameOver(true);
        const safePrize = currentLevel >= 4 ? '5.000 €' : '0 €';
        setPrize(safePrize);
        setTimeout(() => {
          setGameState('lost');
        }, 2000);
      }
    }, 1000);
  };

  if (gameState === 'start' || gameState === 'won' || gameState === 'lost') {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
        <h1 className="text-5xl font-bold mb-8 text-center text-yellow-500">
          {gameState === 'won' ? 'Čestitamo!' : gameState === 'lost' ? 'Kraj igre' : 'Tko želi biti milijunaš?'}
        </h1>
        {gameState !== 'start' && (
          <div className="text-2xl mb-8">Osvojili ste: <span className="text-yellow-500 font-bold">{prize}</span></div>
        )}
        <button 
          onClick={startGame}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full text-2xl transition-all transform hover:scale-105"
        >
          {gameState === 'start' ? 'Pokreni igru' : 'Igraj ponovo'}
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentLevel];

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-4">
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-8 mt-12">
        <div className="flex-1 flex flex-col justify-center">
          <div className="flex justify-center gap-4 mb-8">
            <button 
              onClick={handleFiftyFifty}
              disabled={!lifelines.fiftyFifty || selectedAnswer !== null}
              className={`px-6 py-3 rounded-full font-bold border-2 transition-all ${
                lifelines.fiftyFifty 
                  ? 'border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white' 
                  : 'border-slate-600 text-slate-600 line-through cursor-not-allowed'
              }`}
            >
              50:50
            </button>
            <button 
              onClick={handleSkip}
              disabled={!lifelines.skip || selectedAnswer !== null}
              className={`px-6 py-3 rounded-full font-bold border-2 transition-all ${
                lifelines.skip 
                  ? 'border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white' 
                  : 'border-slate-600 text-slate-600 line-through cursor-not-allowed'
              }`}
            >
              Preskoči
            </button>
            <button 
              onClick={handleReplace}
              disabled={!lifelines.replace || selectedAnswer !== null}
              className={`px-6 py-3 rounded-full font-bold border-2 transition-all ${
                lifelines.replace 
                  ? 'border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white' 
                  : 'border-slate-600 text-slate-600 line-through cursor-not-allowed'
              }`}
            >
              Zamijeni
            </button>
          </div>

          <div className="bg-slate-800 p-8 rounded-lg shadow-xl mb-8 border border-slate-700 relative">
            <button 
              onClick={handleQuit}
              disabled={selectedAnswer !== null}
              className="absolute top-4 right-4 text-slate-500 hover:text-red-500 transition-colors font-semibold"
            >
              Odustani
            </button>
            <h2 className="text-2xl mb-10 text-center min-h-[64px] flex items-center justify-center">
              {currentQuestion?.question}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion?.shuffledAnswers.map((answer, index) => {
                const isHidden = hiddenAnswers.includes(index);
                let btnClass = "bg-slate-700 hover:bg-slate-600 border-slate-600";
                
                if (selectedAnswer === index) {
                  if (answerStatus === 'checking') btnClass = "bg-yellow-600 border-yellow-400";
                  else if (answerStatus === 'correct') btnClass = "bg-green-600 border-green-400";
                  else if (answerStatus === 'wrong') btnClass = "bg-red-600 border-red-400";
                } else if (answerStatus === 'wrong' && answer.correct) {
                  btnClass = "bg-green-600 border-green-400";
                }

                return (
                  <button 
                    key={index}
                    onClick={() => handleAnswer(answer, index)}
                    disabled={selectedAnswer !== null || isHidden}
                    className={`${btnClass} p-4 rounded-lg text-left border-2 transition-all duration-300 flex items-center ${
                      isHidden ? 'opacity-0 cursor-default pointer-events-none' : ''
                    }`}
                  >
                    {!isHidden && (
                      <>
                        <span className="text-yellow-500 font-bold mr-4 text-xl">{String.fromCharCode(65 + index)}:</span>
                        <span className="text-lg">{answer.text}</span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="w-full md:w-80 bg-slate-800 p-6 rounded-lg shadow-xl border border-slate-700">
          <div className="space-y-2">
            {[...levels].map((level) => (
              <div 
                key={level.id}
                className={`flex justify-between px-4 py-2 rounded-md transition-all ${
                  level.id === currentLevel + 1 
                    ? 'bg-yellow-600 text-white font-bold scale-105 shadow-lg' 
                    : level.safe 
                      ? 'text-blue-400 font-semibold' 
                      : 'text-slate-400'
                }`}
              >
                <span className="w-8 text-yellow-500">{level.id}</span>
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
