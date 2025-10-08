export interface SlideData {
  title: string;
  subtitle: string;
  content: React.ReactNode;
  type: 'title' | 'content' | 'interactive' | 'closing';
  bgColor: string;
}

export interface NavigationControlsProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  onGoToSlide?: (index: number) => void; // Make this optional if it wasn't there before
}

export interface SlideProps {
  title: string;
  subtitle: string;
  type: 'title' | 'content' | 'interactive' | 'closing';
  children: React.ReactNode;
}
