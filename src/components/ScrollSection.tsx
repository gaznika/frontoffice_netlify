import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ReactNode, useRef } from 'react';

interface ScrollSectionProps {
  children: ReactNode;
  animation?: 'fade-up' | 'fade-left' | 'fade-right' | 'scale-in';
  delay?: 0 | 200 | 400 | 600;
  className?: string;
}

const ScrollSection = ({ 
  children, 
  animation = 'fade-up',
  delay = 0,
  className = '' 
}: ScrollSectionProps) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const { observe, isVisible } = useScrollAnimation({
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Observe element when ref is attached
  const handleRef = (element: HTMLDivElement | null) => {
    if (element) {
      elementRef.current = element;
      observe(element);
    }
  };

  const animationClass = {
    'fade-up': 'animate-fade-in-up',
    'fade-left': 'animate-fade-in-left', 
    'fade-right': 'animate-fade-in-right',
    'scale-in': 'animate-scale-in'
  }[animation];

  const delayClass = delay > 0 ? `animate-delay-${delay}` : '';

  return (
    <div
      ref={handleRef}
      className={`
        ${isVisible ? animationClass : 'opacity-0'} 
        ${delayClass}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default ScrollSection;