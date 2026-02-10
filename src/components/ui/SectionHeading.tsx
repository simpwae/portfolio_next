'use client';

/**
 * Section Heading Component
 * Animated heading with optional subtitle
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  accent?: string;
  align?: 'left' | 'center' | 'right';
  animated?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  accent,
  align = 'center',
  animated = true,
}) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!animated) return;

    if (titleRef.current) {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          once: true,
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    }

    if (subtitleRef.current) {
      gsap.from(subtitleRef.current, {
        scrollTrigger: {
          trigger: subtitleRef.current,
          start: 'top 80%',
          once: true,
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
      });
    }
  }, [animated]);

  const alignClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right',
  };

  return (
    <div className={cn('mb-12 sm:mb-16', alignClasses[align])}>
      {accent && (
        <div className="mb-4 inline-block px-3 py-1 text-xs font-semibold text-accent uppercase tracking-widest glass glass-sm rounded-full mb-4">
          {accent}
        </div>
      )}
      <h2
        ref={titleRef}
        className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text text-gradient-enhanced smooth-transition"
      >
        {title}
      </h2>
      {subtitle && (
        <p
          ref={subtitleRef}
          className="mt-6 text-lg sm:text-xl text-text-muted max-w-3xl smooth-transition"
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
