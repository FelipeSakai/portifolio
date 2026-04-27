"use client";

import { type ReactNode, useEffect, useRef, useState } from 'react';

type Props = {
  children: ReactNode;
  as?: 'div' | 'section' | 'article';
  className?: string;
  delay?: number;
  variant?: 'up' | 'left' | 'right' | 'scale';
  id?: string;
};

export function ScrollReveal({ children, as = 'div', className = '', delay = 0, variant = 'up', id }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const Component = as;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.18 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      id={id}
      ref={ref as never}
      className={`scroll-reveal scroll-reveal-${variant} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Component>
  );
}
