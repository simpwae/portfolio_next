'use client';

/**
 * Hero Section
 * Landing section with animated text reveal and parallax background
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MagneticButton } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

interface HeroProps {
  id?: string;
}

export const Hero: React.FC<HeroProps> = ({ id = 'hero' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Split title text into words for animation
    if (titleRef.current) {
      const text = titleRef.current.textContent || '';
      titleRef.current.innerHTML = text
        .split(' ')
        .map((word) => `<span class="inline-block overflow-hidden"><span class="inline-block">${word}</span></span>`)
        .join(' ');
    }

    // Animate title words
    if (titleRef.current) {
      const words = titleRef.current.querySelectorAll('span > span');
      gsap.from(words, {
        y: 100,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
      });
    }

    // Animate subtitle
    if (subtitleRef.current) {
      gsap.from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: 'power3.out',
      });
    }

    // Animate description
    if (descriptionRef.current) {
      gsap.from(descriptionRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: 'power3.out',
      });
    }

    // Animate buttons
    if (buttonsRef.current) {
      gsap.from(buttonsRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.8,
        ease: 'power3.out',
      });
    }

    // Animate scroll indicator
    if (scrollIndicatorRef.current) {
      gsap.to(scrollIndicatorRef.current, {
        y: 10,
        opacity: 0.5,
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: 'sine.inOut',
      });
    }
  }, []);

  return (
    <section
      id={id}
      ref={containerRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl opacity-10 animate-pulse" />
      </div>

      {/* Content */}
      <div className="container-max relative z-10 text-center">
        <div className="space-y-6 sm:space-y-8">
          {/* Main Title */}
          <h1
            ref={titleRef}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-text"
          >
            Naqash Amjad
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-2xl sm:text-3xl text-blue-500 font-semibold"
          >
            Full Stack Developer
          </p>

          {/* Description */}
          <p
            ref={descriptionRef}
            className="text-base sm:text-lg text-text-muted max-w-3xl mx-auto leading-relaxed"
          >
            Building scalable systems from research to production. I bridge the gap
            between complex technical challenges and elegant solutions through
            full-stack development and system architecture.
          </p>

          {/* CTA Buttons */}
          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <MagneticButton
              variant="primary"
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start a Conversation
            </MagneticButton>
            <MagneticButton
              variant="outline"
              size="lg"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <p className="text-xs text-text-muted uppercase tracking-widest">Scroll to explore</p>
        <div className="w-0.5 h-8 border-l border-blue-500" />
      </div>
    </section>
  );
};

export default Hero;
