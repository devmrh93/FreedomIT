import type { ReactNode } from 'react';
import { useScrollReveal } from '../hooks/useMotion';

export type RevealVariant =
  | 'fade-up'
  | 'slide-left'
  | 'slide-right'
  | 'scale'
  | 'rotate'
  | 'flip';

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

const variantClassMap: Record<RevealVariant, string> = {
  'fade-up': 'reveal-fade-up',
  'slide-left': 'reveal-slide-left',
  'slide-right': 'reveal-slide-right',
  scale: 'reveal-scale',
  rotate: 'reveal-rotate',
  flip: 'reveal-flip',
};

export function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  className = '',
}: RevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-item ${variantClassMap[variant]} ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
