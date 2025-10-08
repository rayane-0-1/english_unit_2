import { useState, useEffect } from 'react';
import { irregularVerbs } from '../data/quizData.tsx';
import { generateOptions, getRandomVerb } from '../data/quizUtils.tsx';

export const QuizSlide = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [usedVerbs, setUsedVerbs] = useState<number[]>([]);
  const [currentVerb, setCurrentVerb] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [showVerbInfo, setShowVerbInfo] = useState(false);

  // Keyboard event handler
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Check for Ctrl+I or Alt+I
      if ((event.ctrlKey || event.altKey) && event.key === 'i') {
        event.preventDefault(); // Prevent browser's default behavior
        setShowVerbInfo(prev => !prev); // Toggle verb info
      }
      
      // Optional: Also allow Escape to hide verb info
      if (event.key === 'Escape' && showVerbInfo) {
        setShowVerbInfo(false);
      }
    };

    // Add event listener
    window.addEventListener('keydown', handleKeyPress);
    
    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [showVerbInfo]);

  // Initialize quiz
  useEffect(() => {
    if (!currentVerb) {
      const { verb, index } = getRandomVerb(usedVerbs, irregularVerbs);
      setCurrentVerb({ verb, index });
      
      const newQuestions = [
        {
          type: 'past',
          question: `What is the past simple form of "${verb.base}"?`,
          correctAnswer: verb.past,
          options: generateOptions(verb.past, 'past', irregularVerbs)
        },
        {
          type: 'pastParticiple',
          question: `What is the past participle form of "${verb.base}"?`,
          correctAnswer: verb.pastParticiple,
          options: generateOptions(verb.pastParticiple, 'pastParticiple', irregularVerbs)
        },
        {
          type: 'base',
          question: `The past simple is "${verb.past}". What is the base form?`,
          correctAnswer: verb.base,
          options: generateOptions(verb.base, 'base', irregularVerbs)
        }
      ];
      setQuestions(newQuestions);
    }
  }, [currentVerb, usedVerbs]);

  const handleAnswerClick = (answer: string) => {
    if (!questions[currentQuestion]) return;
    
    setSelectedAnswer(answer);
    const correct = answer === questions[currentQuestion].correctAnswer;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer('');
        setIsCorrect(null);
      } else {
        setShowScore(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    const newUsedVerbs = [...usedVerbs, currentVerb.index];
    setUsedVerbs(newUsedVerbs);
    
    const { verb, index } = getRandomVerb(newUsedVerbs, irregularVerbs);
    setCurrentVerb({ verb, index });
    
    const newQuestions = [
      {
        type: 'past',
        question: `What is the past simple form of "${verb.base}"?`,
        correctAnswer: verb.past,
        options: generateOptions(verb.past, 'past', irregularVerbs)
      },
      {
        type: 'pastParticiple',
        question: `What is the past participle form of "${verb.base}"?`,
        correctAnswer: verb.pastParticiple,
        options: generateOptions(verb.pastParticiple, 'pastParticiple', irregularVerbs)
      },
      {
        type: 'base',
        question: `The past simple is "${verb.past}". What is the base form?`,
        correctAnswer: verb.base,
        options: generateOptions(verb.base, 'base', irregularVerbs)
      }
    ];

    setQuestions(newQuestions);
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer('');
    setIsCorrect(null);
    setShowVerbInfo(false); // Hide verb info when resetting quiz
  };

  if (showScore) {
    return (
      <div className="max-w-4xl mx-auto text-center animate-on-enter">
        <div className="bg-white bg-opacity-90 rounded-2xl p-8 shadow-2xl">
          <h3 className="text-4xl font-bold text-gray-800 mb-6">Quiz Complete!</h3>
          <div className="text-6xl font-bold text-green-600 mb-4">
            {score}/{questions.length}
          </div>
          <p className="text-xl text-gray-600 mb-6">
            {score === questions.length ? 'Perfect! You mastered these verbs! 🎉' :
             score >= questions.length / 2 ? 'Good job! Keep practicing! 👍' :
             'Keep studying irregular verbs! 💪'}
          </p>
          <button
            onClick={resetQuiz}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full text-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Try Another Verb
          </button>
        </div>
      </div>
    );
  }

  // Show loading state while questions are being generated
  if (questions.length === 0 || !currentVerb) {
    return (
      <div className="max-w-4xl mx-auto text-center animate-on-enter">
        <div className="bg-white bg-opacity-90 rounded-2xl p-8 shadow-2xl">
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
          <p className="text-xl text-gray-600">Loading quiz...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-on-enter">
      <div className="bg-white bg-opacity-90 rounded-2xl p-8 shadow-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>Score: {score}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-green-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
          {questions[currentQuestion].question}
        </h3>

        {/* Answer Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {questions[currentQuestion].options.map((option: string, index: number) => (
            <button
              key={index}
              onClick={() => handleAnswerClick(option)}
              disabled={selectedAnswer !== ''}
              className={`p-6 text-xl font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                selectedAnswer === ''
                  ? 'bg-blue-100 hover:bg-blue-200 text-blue-800'
                  : selectedAnswer === option
                  ? option === questions[currentQuestion].correctAnswer
                    ? 'bg-green-500 text-white scale-105'
                    : 'bg-red-500 text-white scale-105'
                  : option === questions[currentQuestion].correctAnswer && selectedAnswer !== ''
                  ? 'bg-green-500 text-white scale-105'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Feedback */}
        {isCorrect !== null && (
          <div className={`text-center p-4 rounded-xl mb-4 ${
            isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            <p className="text-xl font-semibold">
              {isCorrect ? '✅ Correct! Well done!' : '❌ Incorrect. Better luck next time!'}
            </p>
            {!isCorrect && (
              <p className="mt-2">
                The correct answer is: <strong>{questions[currentQuestion].correctAnswer}</strong>
              </p>
            )}
          </div>
        )}

        {/* Verb Info Card - Conditionally rendered */}
        {showVerbInfo && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded mt-4 animate-fade-in">
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-bold text-yellow-800">Verb Information (Press Ctrl+I or Alt+I to hide)</h4>
              <button
                onClick={() => setShowVerbInfo(false)}
                className="text-yellow-600 hover:text-yellow-800 text-sm font-semibold"
              >
                ✕ Hide
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="font-semibold text-yellow-700">Base Form</div>
                <div className="text-lg font-bold">{currentVerb.verb.base}</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-yellow-700">Past Simple</div>
                <div className="text-lg font-bold">{currentVerb.verb.past}</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-yellow-700">Past Participle</div>
                <div className="text-lg font-bold">{currentVerb.verb.pastParticiple}</div>
              </div>
            </div>
          </div>
        )}

        {/* Keyboard shortcut hint */}
        {!showVerbInfo && (
          <div className="text-center text-sm text-gray-500 mt-4">
            <p>💡 Press <kbd className="px-2 py-1 bg-gray-200 rounded text-xs font-mono">Ctrl+I</kbd> or <kbd className="px-2 py-1 bg-gray-200 rounded text-xs font-mono">Alt+I</kbd> to show verb information</p>
          </div>
        )}
      </div>
    </div>
  );
};