import { 
  BookOpen, 
  Users, 
  Ear, 
  FileText, 
  MessageSquare, 
  Clock, 
  Calendar, 
  FileType, 
  Newspaper 
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { QuizSlide } from './QuizSlide.tsx';
import { gsap } from 'gsap';

// GSAP-enhanced components
export const TitleSlide = () => {
  const slideRef = useRef(null);
  const iconRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(iconRef.current, 
      { scale: 0, rotation: -180 },
      { scale: 1, rotation: 0, duration: 1, ease: "back.out(1.7)" }
    ).fromTo(textRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.3"
    );
  }, []);

  return (
    <div ref={slideRef} className="text-center">
      <div ref={iconRef} className="mb-8 flex justify-center">
        <Users className="w-32 h-32 text-white/90" />
      </div>
      <p ref={textRef} className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
        Exploring Social Issues, Past and Present
      </p>
    </div>
  );
};

export const Slide1 = () => {
  const slideRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(slideRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
    ).fromTo(cardsRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "back.out(1.2)" }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <div ref={slideRef} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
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
        <div ref={addToRefs} className="bg-blue-50 p-6 rounded-xl hover:shadow-md transition-all duration-300 hover:-translate-y-1">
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

        <div ref={addToRefs} className="bg-blue-50 p-6 rounded-xl hover:shadow-md transition-all duration-300 hover:-translate-y-1">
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
};

export const Slide2 = () => {
  const vocabulary = [
    { word: 'Inequality', definition: 'Unfair difference in wealth, status, or opportunities' },
    { word: 'Poverty', definition: 'State of being extremely poor' },
    { word: 'Discrimination', definition: 'Unfair treatment based on characteristics' },
    { word: 'Marginalized', definition: 'Treated as insignificant or peripheral' },
    { word: 'Social mobility', definition: 'Ability to move between social classes' },
    { word: 'Welfare', definition: 'Government support for those in need' },
  ];

  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(cardsRef.current,
      { 
        scale: 0.8,
        rotationY: -45,
        opacity: 0
      },
      {
        scale: 1,
        rotationY: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out"
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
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
            ref={addToRefs}
            className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-blue-100"
          >
            <h4 className="font-bold text-xl text-blue-800 mb-2">{item.word}</h4>
            <p className="text-gray-700">{item.definition}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Slide3 = () => {
  const itemsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(itemsRef.current,
      { x: -100, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 0.7, 
        stagger: 0.2,
        ease: "elastic.out(1, 0.8)"
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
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
        <div ref={addToRefs} className="bg-red-50 p-6 rounded-xl border-l-4 border-red-500 hover:shadow-md transition-all duration-300">
          <h4 className="font-semibold text-xl mb-3 text-red-800">Unemployment</h4>
          <p className="text-gray-700">Lack of jobs leads to financial insecurity and affects family stability.</p>
        </div>

        <div ref={addToRefs} className="bg-orange-50 p-6 rounded-xl border-l-4 border-orange-500 hover:shadow-md transition-all duration-300">
          <h4 className="font-semibold text-xl mb-3 text-orange-800">Housing Crisis</h4>
          <p className="text-gray-700">Rising costs make it difficult for families to afford safe, stable housing.</p>
        </div>

        <div ref={addToRefs} className="bg-yellow-50 p-6 rounded-xl border-l-4 border-yellow-500 hover:shadow-md transition-all duration-300">
          <h4 className="font-semibold text-xl mb-3 text-yellow-800">Healthcare Access</h4>
          <p className="text-gray-700">Not everyone can access quality medical care due to cost or location.</p>
        </div>
      </div>
    </div>
  );
};

export const Slide4 = () => {
  const [notes, setNotes] = useState({
    climate: '',
    education: '',
    technology: '',
  });

  const textareasRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(textareasRef.current,
      { 
        height: 0,
        opacity: 0,
        paddingTop: 0,
        paddingBottom: 0
      },
      { 
        height: "auto",
        opacity: 1,
        paddingTop: 16,
        paddingBottom: 16,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out"
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !textareasRef.current.includes(el)) {
      textareasRef.current.push(el);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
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
        <div className="bg-blue-50 p-6 rounded-xl">
          <label className="block font-semibold text-lg mb-3 text-blue-800">
            Climate Change Impact on Society
          </label>
          <textarea
            ref={addToRefs}
            value={notes.climate}
            onChange={(e) => setNotes({ ...notes, climate: e.target.value })}
            className="w-full p-4 border-2 border-blue-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            rows={2}
            placeholder="What do you think about climate change's effect on communities?"
          />
        </div>

        <div className="bg-green-50 p-6 rounded-xl">
          <label className="block font-semibold text-lg mb-3 text-green-800">
            Education Equality
          </label>
          <textarea
            ref={addToRefs}
            value={notes.education}
            onChange={(e) => setNotes({ ...notes, education: e.target.value })}
            className="w-full p-4 border-2 border-green-200 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
            rows={2}
            placeholder="Should everyone have equal access to quality education?"
          />
        </div>

        <div className="bg-purple-50 p-6 rounded-xl">
          <label className="block font-semibold text-lg mb-3 text-purple-800">
            Technology and Social Connection
          </label>
          <textarea
            ref={addToRefs}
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

  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(cardsRef.current,
      { 
        scaleX: 0,
        transformOrigin: "left center"
      },
      { 
        scaleX: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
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
            ref={addToRefs}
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

export const Slide6 = () => {
  const columnsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(columnsRef.current,
      { 
        y: 100,
        opacity: 0,
        rotationX: 45
      },
      { 
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.2)"
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !columnsRef.current.includes(el)) {
      columnsRef.current.push(el);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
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
        <div ref={addToRefs} className="bg-blue-50 p-6 rounded-xl">
          <h4 className="font-bold text-2xl mb-4 text-blue-800">Articles (a/an/the)</h4>
          <div className="space-y-3 text-gray-700">
            <div className="p-3 bg-white rounded-lg">
              <span className="font-semibold">a/an:</span> Use for singular, countable nouns (first mention)
              <div className="text-sm mt-1 text-gray-600">Ex: "A homeless person needs support."</div>
            </div>
            <div className="p-3 bg-white rounded-lg">
              <span className="font-semibold">the:</span> Use for specific or previously mentioned nouns
              <div className="text-sm mt-1 text-gray-600">Ex: "The government should address the crisis."</div>
            </div>
          </div>
        </div>

        <div ref={addToRefs} className="bg-green-50 p-6 rounded-xl">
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
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide7 = () => {
  const columnsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(columnsRef.current,
      { 
        x: (index) => index === 0 ? -100 : 100,
        opacity: 0
      },
      { 
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !columnsRef.current.includes(el)) {
      columnsRef.current.push(el);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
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
        <div ref={addToRefs} className="bg-amber-50 p-6 rounded-xl border-2 border-amber-200">
          <h4 className="font-bold text-2xl mb-4 text-amber-800 flex items-center gap-2">
            <Clock className="w-6 h-6" />
            Past Society
          </h4>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>Extended families and tight-knit communities</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>Face-to-face communication</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>Manual and community-based work</span>
            </li>
          </ul>
        </div>

        <div ref={addToRefs} className="bg-cyan-50 p-6 rounded-xl border-2 border-cyan-200">
          <h4 className="font-bold text-2xl mb-4 text-cyan-800 flex items-center gap-2">
            <Users className="w-6 h-6" />
            Present Society
          </h4>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-cyan-600 mt-1">•</span>
              <span>Nuclear families and diverse communities</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-600 mt-1">•</span>
              <span>Instant digital communication</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-600 mt-1">•</span>
              <span>Technology-driven industries</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export const Slide8 = () => {
  const wordFormations = [
    { base: 'employ', forms: 'employer, employee, employment, unemployment, unemployed', type: 'Noun + Suffix' },
    { base: 'home', forms: 'homeless, homelessness', type: 'Adjective + Suffix' },
    { base: 'equal', forms: 'equality, inequality, equalize', type: 'Adjective → Noun' },
    { base: 'society', forms: 'social, socialize, societal, antisocial', type: 'Noun → Adjective' },
  ];

  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(cardsRef.current,
      { 
        rotationY: 90,
        opacity: 0,
        transformOrigin: "left center"
      },
      { 
        rotationY: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out"
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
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
            ref={addToRefs}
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
    </div>
  );
};

export const Slide9 = () => {
  const sectionsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(sectionsRef.current,
      { 
        scale: 0.8,
        opacity: 0,
        y: 50
      },
      { 
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: "back.out(1.2)"
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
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
        <div ref={addToRefs} className="bg-green-50 p-6 rounded-xl border-l-4 border-green-500">
          <h4 className="font-semibold text-xl mb-3 text-green-800">Positive Coverage</h4>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Rich cultural heritage and historical significance</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Growing tourism industry</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Renewable energy initiatives</span>
            </li>
          </ul>
        </div>

        <div ref={addToRefs} className="bg-yellow-50 p-6 rounded-xl border-l-4 border-yellow-500">
          <h4 className="font-semibold text-xl mb-3 text-yellow-800">Challenges Highlighted</h4>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">!</span>
              <span>Economic inequality</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">!</span>
              <span>Educational access concerns</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">!</span>
              <span>Water scarcity issues</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export const ClosingSlide = () => {
  const slideRef = useRef(null);
  const iconRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const quoteRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(iconRef.current,
      { scale: 0, rotation: 360 },
      { scale: 1, rotation: 0, duration: 1.2, ease: "elastic.out(1, 0.8)" }
    ).fromTo(titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.5"
    ).fromTo(textRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
      "-=0.3"
    ).fromTo(quoteRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.2)" },
      "-=0.2"
    );
  }, []);

  return (
    <div ref={slideRef} className="text-center">
      <div ref={iconRef} className="mb-8 flex justify-center">
        <Users className="w-32 h-32 text-white/90" />
      </div>
      <h2 ref={titleRef} className="text-4xl font-semibold mb-6 text-white">Unit 2: Complete!</h2>
      <p ref={textRef} className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
        We've explored social issues, vocabulary, grammar, and cultural perspectives.
        Understanding society helps us become more aware, empathetic, and engaged citizens.
      </p>
      <div ref={quoteRef} className="bg-white/20 backdrop-blur-sm rounded-xl p-6 max-w-2xl mx-auto">
        <p className="text-lg text-white italic">
          "The purpose of education is to replace an empty mind with an open one."
        </p>
        <p className="text-white/80 mt-2">— Malcolm Forbes</p>
      </div>
    </div>
  );
};