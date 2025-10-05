import { BookOpen, Users, Ear, FileText, MessageSquare, Clock, Calendar, FileType, Newspaper } from 'lucide-react';
import { useState } from 'react';

export const TitleSlide = () => (
  <div className="text-center">
    <div className="mb-8 flex justify-center animate-on-enter">
      <Users className="w-32 h-32 text-white/90 animate-bounce-slow" />
    </div>
    <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto animate-on-enter">
      Exploring Social Issues, Past and Present
    </p>
  </div>
);

export const Slide1 = () => (
  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl animate-on-enter">
    <div className="flex items-start gap-6 mb-8">
      <BookOpen className="w-12 h-12 text-blue-600 flex-shrink-0" />
      <div>
        <h3 className="text-3xl font-semibold mb-4 text-gray-800">Reading Prediction</h3>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Before reading about homeless children, let's predict what we might learn:
        </p>
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-4">
      <div className="bg-blue-50 p-6 rounded-xl hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-on-enter">
        <h4 className="font-semibold text-xl mb-2 text-blue-800">Possible Topics</h4>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>Causes of homelessness among children</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>Daily challenges they face</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>Support systems and solutions</span>
          </li>
        </ul>
      </div>

      <div className="bg-blue-50 p-6 rounded-xl hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-on-enter">
        <h4 className="font-semibold text-xl mb-2 text-blue-800">Questions to Consider</h4>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>What are their basic needs?</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>How can society help?</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>What role does education play?</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
);

export const Slide2 = () => {
  const vocabulary = [
    { word: 'Inequality', definition: 'Unfair difference in wealth, status, or opportunities' },
    { word: 'Poverty', definition: 'State of being extremely poor' },
    { word: 'Discrimination', definition: 'Unfair treatment based on characteristics' },
    { word: 'Marginalized', definition: 'Treated as insignificant or peripheral' },
    { word: 'Social mobility', definition: 'Ability to move between social classes' },
    { word: 'Welfare', definition: 'Government support for those in need' },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl animate-on-enter">
      <div className="flex items-start gap-6 mb-8">
        <FileText className="w-12 h-12 text-blue-600 flex-shrink-0" />
        <div>
          <h3 className="text-3xl font-semibold mb-4 text-gray-800">Society Vocabulary</h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            Essential words to discuss social issues effectively
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {vocabulary.map((item, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-blue-100 animate-on-enter"
          >
            <h4 className="font-bold text-xl text-blue-800 mb-2">{item.word}</h4>
            <p className="text-gray-700">{item.definition}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Slide3 = () => (
  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl animate-on-enter">
    <div className="flex items-start gap-6 mb-8">
      <Ear className="w-12 h-12 text-blue-600 flex-shrink-0" />
      <div>
        <h3 className="text-3xl font-semibold mb-4 text-gray-800">Listening: Social Problems</h3>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Key issues people discuss in their communities
        </p>
      </div>
    </div>

    <div className="space-y-6">
      <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-500 hover:shadow-md transition-all duration-300 animate-on-enter">
        <h4 className="font-semibold text-xl mb-3 text-red-800">Unemployment</h4>
        <p className="text-gray-700">Lack of jobs leads to financial insecurity and affects family stability. Many struggle to find work that matches their skills.</p>
      </div>

      <div className="bg-orange-50 p-6 rounded-xl border-l-4 border-orange-500 hover:shadow-md transition-all duration-300 animate-on-enter">
        <h4 className="font-semibold text-xl mb-3 text-orange-800">Housing Crisis</h4>
        <p className="text-gray-700">Rising costs make it difficult for families to afford safe, stable housing. This issue affects both rural and urban areas.</p>
      </div>

      <div className="bg-yellow-50 p-6 rounded-xl border-l-4 border-yellow-500 hover:shadow-md transition-all duration-300 animate-on-enter">
        <h4 className="font-semibold text-xl mb-3 text-yellow-800">Healthcare Access</h4>
        <p className="text-gray-700">Not everyone can access quality medical care due to cost, location, or availability of services.</p>
      </div>
    </div>
  </div>
);

export const Slide4 = () => {
  const [notes, setNotes] = useState({
    climate: '',
    education: '',
    technology: '',
  });

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl animate-on-enter">
      <div className="flex items-start gap-6 mb-8">
        <FileText className="w-12 h-12 text-blue-600 flex-shrink-0" />
        <div>
          <h3 className="text-3xl font-semibold mb-4 text-gray-800">Quick Notes & Opinions</h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Write your thoughts on these societal issues
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-blue-50 p-6 rounded-xl animate-on-enter">
          <label className="block font-semibold text-lg mb-3 text-blue-800">
            Climate Change Impact on Society
          </label>
          <textarea
            value={notes.climate}
            onChange={(e) => setNotes({ ...notes, climate: e.target.value })}
            className="w-full p-4 border-2 border-blue-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            rows={2}
            placeholder="What do you think about climate change's effect on communities?"
          />
        </div>

        <div className="bg-green-50 p-6 rounded-xl animate-on-enter">
          <label className="block font-semibold text-lg mb-3 text-green-800">
            Education Equality
          </label>
          <textarea
            value={notes.education}
            onChange={(e) => setNotes({ ...notes, education: e.target.value })}
            className="w-full p-4 border-2 border-green-200 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
            rows={2}
            placeholder="Should everyone have equal access to quality education?"
          />
        </div>

        <div className="bg-purple-50 p-6 rounded-xl animate-on-enter">
          <label className="block font-semibold text-lg mb-3 text-purple-800">
            Technology and Social Connection
          </label>
          <textarea
            value={notes.technology}
            onChange={(e) => setNotes({ ...notes, technology: e.target.value })}
            className="w-full p-4 border-2 border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
            rows={2}
            placeholder="Does technology bring us together or push us apart?"
          />
        </div>
      </div>
    </div>
  );
};

export const Slide5 = () => {
  const complaints = [
    { phrase: "I'm fed up with...", example: "I'm fed up with the noise pollution in our neighborhood." },
    { phrase: "I can't stand...", example: "I can't stand how people ignore recycling." },
    { phrase: "It really annoys me when...", example: "It really annoys me when public services are delayed." },
    { phrase: "I'm sick and tired of...", example: "I'm sick and tired of seeing litter everywhere." },
    { phrase: "What bothers me is...", example: "What bothers me is the lack of youth programs." },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl animate-on-enter">
      <div className="flex items-start gap-6 mb-8">
        <MessageSquare className="w-12 h-12 text-blue-600 flex-shrink-0" />
        <div>
          <h3 className="text-3xl font-semibold mb-4 text-gray-800">Expressions of Complaining</h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            How to express dissatisfaction about social issues
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {complaints.map((item, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-l-4 border-red-400"
          >
            <div className="font-bold text-xl text-red-700 mb-2">{item.phrase}</div>
            <div className="text-gray-700 italic">"{item.example}"</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Slide6 = () => (
  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl animate-on-enter">
    <div className="flex items-start gap-6 mb-8">
      <Clock className="w-12 h-12 text-blue-600 flex-shrink-0" />
      <div>
        <h3 className="text-3xl font-semibold mb-4 text-gray-800">Grammar: Articles & "Used To"</h3>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          Master the use of a/an/the and describing past habits
        </p>
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-blue-50 p-6 rounded-xl">
        <h4 className="font-bold text-2xl mb-4 text-blue-800">Articles (a/an/the)</h4>
        <div className="space-y-3 text-gray-700">
          <div className="p-3 bg-white rounded-lg">
            <span className="font-semibold">a/an:</span> Use for singular, countable nouns (first mention)
            <div className="text-sm mt-1 text-gray-600">Ex: "A homeless person needs the support of the community."</div>
          </div>
          <div className="p-3 bg-white rounded-lg">
            <span className="font-semibold">the:</span> Use for specific or previously mentioned nouns
            <div className="text-sm mt-1 text-gray-600">Ex: "The government should address the housing crisis."</div>
          </div>
          <div className="p-3 bg-white rounded-lg">
            <span className="font-semibold">no article:</span> Use for plural/uncountable (general)
            <div className="text-sm mt-1 text-gray-600">Ex: "Children deserve equal opportunities."</div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 p-6 rounded-xl">
        <h4 className="font-bold text-2xl mb-4 text-green-800">Used To</h4>
        <div className="space-y-3 text-gray-700">
          <p className="p-3 bg-white rounded-lg">
            <span className="font-semibold">Purpose:</span> Describe past habits or states that are no longer true
          </p>
          <div className="p-3 bg-white rounded-lg">
            <div className="font-semibold mb-2">Examples:</div>
            <ul className="space-y-2 text-sm">
              <li>"People used to rely on local markets."</li>
              <li>"Communities used to be more close-knit."</li>
              <li>"We didn't use to have social media."</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const Slide7 = () => (
  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl animate-on-enter">
    <div className="flex items-start gap-6 mb-8">
      <Calendar className="w-12 h-12 text-blue-600 flex-shrink-0" />
      <div>
        <h3 className="text-3xl font-semibold mb-4 text-gray-800">Past vs Present Society</h3>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          A comparison of life in society: then and now
        </p>
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-amber-50 p-6 rounded-xl border-2 border-amber-200">
        <h4 className="font-bold text-2xl mb-4 text-amber-800 flex items-center gap-2">
          <Clock className="w-6 h-6" />
          Past Society
        </h4>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-1">•</span>
            <span>People used to live in extended families and tight-knit communities</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-1">•</span>
            <span>Communication was face-to-face or by letter</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-1">•</span>
            <span>Most work was manual and community-based</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-1">•</span>
            <span>Entertainment was simpler and local</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-1">•</span>
            <span>Social roles were more rigid and traditional</span>
          </li>
        </ul>
      </div>

      <div className="bg-cyan-50 p-6 rounded-xl border-2 border-cyan-200">
        <h4 className="font-bold text-2xl mb-4 text-cyan-800 flex items-center gap-2">
          <Users className="w-6 h-6" />
          Present Society
        </h4>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-cyan-600 mt-1">•</span>
            <span>Nuclear families are common; communities are more diverse</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-600 mt-1">•</span>
            <span>Instant digital communication dominates</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-600 mt-1">•</span>
            <span>Technology drives most industries</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-600 mt-1">•</span>
            <span>Global entertainment accessible anytime</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-600 mt-1">•</span>
            <span>More flexibility but also more individualism</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="mt-6 bg-blue-100 p-5 rounded-xl">
      <p className="text-gray-800 text-center italic">
        "While society has gained convenience and connectivity, we face new challenges like social isolation and information overload."
      </p>
    </div>
  </div>
);

export const Slide8 = () => {
  const wordFormations = [
    { base: 'employ', forms: 'employer, employee, employment, unemployment, unemployed', type: 'Noun + Suffix' },
    { base: 'home', forms: 'homeless, homelessness', type: 'Adjective + Suffix' },
    { base: 'equal', forms: 'equality, inequality, equalize', type: 'Adjective → Noun' },
    { base: 'society', forms: 'social, socialize, societal, antisocial', type: 'Noun → Adjective' },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl animate-on-enter">
      <div className="flex items-start gap-6 mb-8">
        <FileType className="w-12 h-12 text-blue-600 flex-shrink-0" />
        <div>
          <h3 className="text-3xl font-semibold mb-4 text-gray-800">Word Formation</h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Understanding how English words are built from roots and affixes
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {wordFormations.map((item, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-violet-50 to-purple-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 bg-purple-200 text-purple-800 font-bold rounded-full text-sm mb-2">
                  {item.type}
                </span>
                <div className="text-2xl font-bold text-purple-900 mb-2">
                  Base: <span className="text-purple-600">{item.base}</span>
                </div>
                <div className="text-gray-700">
                  <span className="font-semibold">Related forms:</span> {item.forms}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-purple-100 p-5 rounded-xl">
        <p className="text-gray-800 text-center">
          <span className="font-semibold">Tip:</span> Recognizing word families helps expand vocabulary and understand meaning through context!
        </p>
      </div>
    </div>
  );
};

export const Slide9 = () => (
  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl animate-on-enter">
    <div className="flex items-start gap-6 mb-8">
      <Newspaper className="w-12 h-12 text-blue-600 flex-shrink-0" />
      <div>
        <h3 className="text-3xl font-semibold mb-4 text-gray-800">Morocco in International Newspapers</h3>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          How Morocco's image is portrayed globally
        </p>
      </div>
    </div>

    <div className="space-y-6">
      <div className="bg-green-50 p-6 rounded-xl border-l-4 border-green-500">
        <h4 className="font-semibold text-xl mb-3 text-green-800">Positive Coverage</h4>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-green-600 mt-1">✓</span>
            <span>Rich cultural heritage and historical significance</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 mt-1">✓</span>
            <span>Growing tourism industry and diverse landscapes</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 mt-1">✓</span>
            <span>Renewable energy initiatives and solar projects</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 mt-1">✓</span>
            <span>Strategic geographic location and trade partnerships</span>
          </li>
        </ul>
      </div>

      <div className="bg-yellow-50 p-6 rounded-xl border-l-4 border-yellow-500">
        <h4 className="font-semibold text-xl mb-3 text-yellow-800">Challenges Highlighted</h4>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-yellow-600 mt-1">!</span>
            <span>Economic inequality and rural-urban divide</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-600 mt-1">!</span>
            <span>Educational access and quality concerns</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-600 mt-1">!</span>
            <span>Water scarcity and climate change impacts</span>
          </li>
        </ul>
      </div>

      <div className="bg-blue-100 p-5 rounded-xl">
        <p className="text-gray-800 text-center italic">
          "International media shapes global perceptions. Understanding both positive and critical coverage helps us see the full picture of Morocco's place in the world."
        </p>
      </div>
    </div>
  </div>
);

export const QuizSlide = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 'q1',
      question: 'Which expression is used for complaining?',
      options: ['I love it when...', 'I\'m fed up with...', 'I enjoy...', 'It makes me happy when...'],
      correct: 'I\'m fed up with...',
    },
    {
      id: 'q2',
      question: 'What does "used to" describe?',
      options: ['Future plans', 'Present habits', 'Past habits', 'Ongoing actions'],
      correct: 'Past habits',
    },
    {
      id: 'q3',
      question: 'What is the base word of "inequality"?',
      options: ['equal', 'quality', 'equity', 'quest'],
      correct: 'equal',
    },
  ];

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const checkAnswers = () => {
    setShowResults(true);
  };

  const score = questions.filter(q => answers[q.id] === q.correct).length;

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl animate-on-enter">
      <div className="text-center mb-8">
        <h3 className="text-3xl font-semibold mb-4 text-gray-800">Quick Quiz</h3>
        <p className="text-lg text-gray-700">Test your knowledge from this unit!</p>
      </div>

      <div className="space-y-6">
        {questions.map((q, index) => (
          <div key={q.id} className="bg-blue-50 p-6 rounded-xl">
            <h4 className="font-semibold text-xl mb-4 text-gray-800">
              {index + 1}. {q.question}
            </h4>
            <div className="space-y-2">
              {q.options.map((option) => {
                const isSelected = answers[q.id] === option;
                const isCorrect = option === q.correct;
                const showCorrect = showResults && isCorrect;
                const showIncorrect = showResults && isSelected && !isCorrect;

                return (
                  <button
                    key={option}
                    onClick={() => !showResults && handleAnswer(q.id, option)}
                    disabled={showResults}
                    className={`w-full text-left p-4 rounded-lg transition-all duration-200 ${
                      showCorrect
                        ? 'bg-green-200 border-2 border-green-500'
                        : showIncorrect
                        ? 'bg-red-200 border-2 border-red-500'
                        : isSelected
                        ? 'bg-blue-200 border-2 border-blue-500'
                        : 'bg-white hover:bg-blue-100 border-2 border-gray-200'
                    } ${showResults ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {!showResults ? (
        <div className="text-center mt-8">
          <button
            onClick={checkAnswers}
            disabled={Object.keys(answers).length !== questions.length}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Check Answers
          </button>
        </div>
      ) : (
        <div className="mt-8 bg-blue-100 p-6 rounded-xl text-center">
          <h4 className="text-2xl font-bold text-gray-800 mb-2">
            Your Score: {score} / {questions.length}
          </h4>
          <p className="text-gray-700">
            {score === questions.length
              ? 'Perfect! You mastered this unit!'
              : score >= questions.length / 2
              ? 'Great job! Keep learning!'
              : 'Review the material and try again!'}
          </p>
        </div>
      )}
    </div>
  );
};

export const ClosingSlide = () => (
  <div className="text-center">
    <div className="mb-8 flex justify-center">
      <Users className="w-32 h-32 text-white/90 animate-pulse" />
    </div>
    <h2 className="text-4xl font-semibold mb-6 text-white">Unit 2: Complete!</h2>
    <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
      We've explored social issues, vocabulary, grammar, and cultural perspectives.
      Understanding society helps us become more aware, empathetic, and engaged citizens.
    </p>
    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 max-w-2xl mx-auto">
      <p className="text-lg text-white italic">
        "The purpose of education is to replace an empty mind with an open one."
      </p>
      <p className="text-white/80 mt-2">— Malcolm Forbes</p>
    </div>
  </div>
);
