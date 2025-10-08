import { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import Slide from './components/Slide';
import NavigationControls from './components/NavigationControls';
// Import regular slides from SlideContent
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
  ClosingSlide,
} from './slides/SlideContent';

// Import QuizSlide separately
import { QuizSlide } from './slides/QuizSlide';

// Create slides array including QuizSlide
const slides = [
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
  QuizSlide,  // Add the quiz as slide 10
  ClosingSlide, // Closing slide becomes slide 11
];


// Register Flip plugin
gsap.registerPlugin(Flip);

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const slideRef = useRef<HTMLDivElement>(null);
  const previousSlideRef = useRef<number>(0);

  const slides = [
    {
      title: 'Unit 2: Society',
      subtitle: '',
      content: <TitleSlide />,
      type: 'title' as const,
      bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      title: 'Predicting Content',
      subtitle: 'Homeless Children',
      content: <Slide1 />,
      type: 'content' as const,
      bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      title: 'Society Vocabulary',
      subtitle: 'Essential Terms',
      content: <Slide2 />,
      type: 'content' as const,
      bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
    {
      title: 'Listening Practice',
      subtitle: 'Social Problems',
      content: <Slide3 />,
      type: 'content' as const,
      bgColor: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    },
    {
      title: 'Your Thoughts',
      subtitle: 'Notes & Opinions',
      content: <Slide4 />,
      type: 'interactive' as const,
      bgColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    },
    {
      title: 'Expressions',
      subtitle: 'How to Complain',
      content: <Slide5 />,
      type: 'content' as const,
      bgColor: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    },
    {
      title: 'Grammar Focus',
      subtitle: 'Articles & Used To',
      content: <Slide6 />,
      type: 'content' as const,
      bgColor: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    },
    {
      title: 'Then & Now',
      subtitle: 'Society Comparison',
      content: <Slide7 />,
      type: 'content' as const,
      bgColor: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    },
    {
      title: 'Word Formation',
      subtitle: 'Building Vocabulary',
      content: <Slide8 />,
      type: 'content' as const,
      bgColor: 'linear-gradient(135deg, #fd746c 0%, #ff9068 100%)',
    },
    {
      title: 'Morocco in the News',
      subtitle: 'International Image',
      content: <Slide9 />,
      type: 'content' as const,
      bgColor: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
    },
    {
      title: 'Test Your Knowledge',
      subtitle: 'Interactive Quiz',
      content: <QuizSlide />,
      type: 'interactive' as const,
      bgColor: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    },
    {
      title: 'Thank You',
      subtitle: '',
      content: <ClosingSlide />,
      type: 'closing' as const,
      bgColor: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    },
  ];

  const goToNext = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection('next');
      previousSlideRef.current = currentSlide;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentSlide(currentSlide + 1);
    }
  }, [currentSlide, slides.length]);

  const goToPrev = useCallback(() => {
    if (currentSlide > 0) {
      setDirection('prev');
      previousSlideRef.current = currentSlide;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentSlide(currentSlide - 1);
    }
  }, [currentSlide]);

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentSlide ? 'next' : 'prev');
    previousSlideRef.current = currentSlide;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentSlide(index);
  }, [currentSlide]);

  // Enhanced keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goToPrev();
      } else if (e.key >= '1' && e.key <= '9') {
        e.preventDefault();
        const slideIndex = parseInt(e.key) - 1;
        if (slideIndex < slides.length) {
          goToSlide(slideIndex);
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(slides.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev, goToSlide, slides.length]);

  // Enhanced animations
  // Enhanced animations
useEffect(() => {
  if (slideRef.current) {
    const slideElement = slideRef.current;
    
    // Simple background color transition
    gsap.to(slideElement, {
      background: slides[currentSlide].bgColor,
      duration: 0.8,
      ease: 'power2.inOut'
    });

    // Reset transform properties before animation
    gsap.set(slideElement, { clearProps: "transform, opacity" });

    // Simple slide transition
    const slideTransition = gsap.timeline();
    
    if (direction === 'next') {
      slideTransition.fromTo(
        slideElement,
        {
          x: 50,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
        }
      );
    } else {
      slideTransition.fromTo(
        slideElement,
        {
          x: -50,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
        }
      );
    }

    // Simple content animation
    const contentElements = slideElement.querySelectorAll('.animate-on-enter');
    const title = slideElement.querySelector('.slide-title');
    const subtitle = slideElement.querySelector('.slide-subtitle');

    // Reset content elements
    gsap.set(contentElements, { clearProps: "all" });
    gsap.set(title, { clearProps: "all" });
    gsap.set(subtitle, { clearProps: "all" });

    // Title animation (simplified)
    if (title) {
      gsap.fromTo(
        title,
        {
          opacity: 0,
          y: -30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          ease: 'power2.out'
        }
      );
    }

    // Subtitle animation
    if (subtitle) {
      gsap.fromTo(
        subtitle,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.4,
          ease: 'power2.out'
        }
      );
    }

    // Content elements animation
    if (contentElements.length > 0) {
      gsap.fromTo(
        contentElements,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          delay: 0.3,
          ease: 'power2.out'
        }
      );
    }

    // Progress bar animation
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
      gsap.to(progressBar, {
        width: `${((currentSlide + 1) / slides.length) * 100}%`,
        duration: 0.5,
        ease: 'power2.out'
      });
    }
  }
}, [currentSlide, direction, slides]);

  const currentSlideData = slides[currentSlide];

  return (
    <div 
      className="relative min-h-screen transition-all duration-1000"
      ref={slideRef}
      style={{
        background: currentSlideData.bgColor,
        backgroundSize: '200% 200%',
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-32 h-32 bg-white opacity-5 rounded-full -translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white opacity-5 rounded-full translate-x-24 translate-y-24"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white opacity-10 rounded-full blur-sm"></div>
      </div>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-black bg-opacity-20 z-50">
        <div 
          className="progress-bar h-full bg-white bg-opacity-80 transition-all duration-500"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        ></div>
      </div>

      {/* Slide Counter */}
      <div className="fixed top-4 right-4 z-50">
        <div className="bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm font-medium">
          {currentSlide + 1} / {slides.length}
        </div>
      </div>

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
        onGoToSlide={goToSlide}
      />

      {/* Quick Navigation Dots */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-40">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white scale-125' 
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default App;