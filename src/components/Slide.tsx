import React from 'react';
import { SlideProps } from '../types/slides.tsx';

const Slide: React.FC<SlideProps> = ({ title, subtitle, type, children }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative z-10">
      {/* Header */}
      <div className="text-center mb-8 max-w-4xl mx-auto">
        <h1 className="slide-title text-5xl md:text-6xl font-bold text-white mb-4 animate-on-enter">
          {title}
        </h1>
        {subtitle && (
          <h2 className="slide-subtitle text-2xl md:text-3xl text-white opacity-90 animate-on-enter">
            {subtitle}
          </h2>
        )}
      </div>

      {/* Content */}
      <div className="w-full max-w-6xl mx-auto">
        <div className={`animate-on-enter ${
          type === 'title' ? 'text-center' : ''
        }`}>
          {children}
        </div>
      </div>

      {/* Decorative elements based on slide type */}
      {type === 'title' && (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="text-white text-center">
            <span className="block mb-2">Scroll or use arrow keys to navigate</span>
            <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default Slide;