import { ReactNode } from 'react';

interface SlideProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  type?: 'title' | 'content' | 'interactive' | 'closing';
}

export default function Slide({ title, subtitle, children, type = 'content' }: SlideProps) {
  const bgColors = {
    title: 'bg-gradient-to-br from-blue-600 to-blue-800',
    content: 'bg-gradient-to-br from-slate-50 to-slate-100',
    interactive: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
    closing: 'bg-gradient-to-br from-amber-600 to-amber-800',
  };

  const textColors = {
    title: 'text-white',
    content: 'text-gray-900',
    interactive: 'text-gray-900',
    closing: 'text-white',
  };

  return (
    <div className={`min-h-screen flex items-start justify-center p-8 pt-16 pb-32 ${bgColors[type]} transition-all duration-700`}>
      <div className="max-w-5xl w-full flex flex-col">
        <div className="text-center mb-8">
          <h1 className={`text-4xl md:text-5xl font-bold mb-3 ${textColors[type]} animate-fade-in`}>
            {title}
          </h1>
          {subtitle && (
            <h2 className={`text-xl md:text-2xl ${textColors[type]} opacity-90 animate-fade-in-delay`}>
              {subtitle}
            </h2>
          )}
        </div>
        <div className={`${textColors[type]} animate-slide-up`}>
          {children}
        </div>
      </div>
    </div>
  );
}
