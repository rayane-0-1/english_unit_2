import React from 'react';
import { NavigationControlsProps } from '../types/slides.tsx';

const NavigationControls: React.FC<NavigationControlsProps> = ({
  currentSlide,
  totalSlides,
  onNext,
  onPrev,
  onGoToSlide // Add this prop
}) => {
  return (
    <div className="fixed bottom-8 right-8 flex flex-col space-y-4 z-40">
      {/* Previous Button */}
      <button
        onClick={onPrev}
        disabled={currentSlide === 0}
        className={`p-4 rounded-full shadow-lg transition-all duration-300 ${
          currentSlide === 0
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-white hover:bg-gray-100 hover:scale-110'
        }`}
      >
        <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next Button */}
      <button
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        className={`p-4 rounded-full shadow-lg transition-all duration-300 ${
          currentSlide === totalSlides - 1
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-white hover:bg-gray-100 hover:scale-110'
        }`}
      >
        <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Optional: Slide Picker - only render if onGoToSlide is provided */}
      {onGoToSlide && (
        <div className="bg-white bg-opacity-90 rounded-lg p-3 shadow-lg">
          <select
            value={currentSlide}
            onChange={(e) => onGoToSlide(Number(e.target.value))}
            className="bg-transparent text-gray-800 text-sm font-medium focus:outline-none"
          >
            {Array.from({ length: totalSlides }, (_, i) => (
              <option key={i} value={i}>
                Slide {i + 1}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};

export default NavigationControls;