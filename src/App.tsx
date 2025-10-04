import { useState, useEffect, useCallback } from 'react';
import Slide from './components/Slide';
import NavigationControls from './components/NavigationControls';
import {
  TitleSlide,
  Slide1,
  Slide2,
  Slide3,
  Slide4,
  Slide5,
  Slide6,
  Slide7,
  Slide8,
  Slide9,
  QuizSlide,
  ClosingSlide,
} from './slides/SlideContent';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Unit 2: Society',
      subtitle: '',
      content: <TitleSlide />,
      type: 'title' as const,
    },
    {
      title: 'Predicting Content',
      subtitle: 'Homeless Children',
      content: <Slide1 />,
      type: 'content' as const,
    },
    {
      title: 'Society Vocabulary',
      subtitle: 'Essential Terms',
      content: <Slide2 />,
      type: 'content' as const,
    },
    {
      title: 'Listening Practice',
      subtitle: 'Social Problems',
      content: <Slide3 />,
      type: 'content' as const,
    },
    {
      title: 'Your Thoughts',
      subtitle: 'Notes & Opinions',
      content: <Slide4 />,
      type: 'interactive' as const,
    },
    {
      title: 'Expressions',
      subtitle: 'How to Complain',
      content: <Slide5 />,
      type: 'content' as const,
    },
    {
      title: 'Grammar Focus',
      subtitle: 'Articles & Used To',
      content: <Slide6 />,
      type: 'content' as const,
    },
    {
      title: 'Then & Now',
      subtitle: 'Society Comparison',
      content: <Slide7 />,
      type: 'content' as const,
    },
    {
      title: 'Word Formation',
      subtitle: 'Building Vocabulary',
      content: <Slide8 />,
      type: 'content' as const,
    },
    {
      title: 'Morocco in the News',
      subtitle: 'International Image',
      content: <Slide9 />,
      type: 'content' as const,
    },
    {
      title: 'Test Your Knowledge',
      subtitle: 'Interactive Quiz',
      content: <QuizSlide />,
      type: 'interactive' as const,
    },
    {
      title: 'Thank You',
      subtitle: '',
      content: <ClosingSlide />,
      type: 'closing' as const,
    },
  ];

  const goToNext = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  }, [currentSlide, slides.length]);

  const goToPrev = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev]);

  const currentSlideData = slides[currentSlide];

  return (
    <div className="relative">
      <Slide
        title={currentSlideData.title}
        subtitle={currentSlideData.subtitle}
        type={currentSlideData.type}
      >
        {currentSlideData.content}
      </Slide>

      <NavigationControls
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onNext={goToNext}
        onPrev={goToPrev}
      />
    </div>
  );
}

export default App;
