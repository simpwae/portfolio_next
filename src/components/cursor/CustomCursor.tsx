'use client';

/**
 * Custom Cursor Component
 * Renders a smooth, magnetic cursor with context-aware states
 */
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useMousePosition, useTouchDevice, usePrefersReducedMotion } from '@/lib/hooks';
import { CursorState } from '@/types';
import { cn } from '@/lib/utils/cn';

export const CustomCursor = () => {
  const isTouch = useTouchDevice();
  const prefersReducedMotion = usePrefersReducedMotion();
  const mousePos = useMousePosition();
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const [cursorState, setCursorState] = useState<CursorState>('default');

  // Hide cursor on touch devices or if prefers reduced motion
  if (isTouch || prefersReducedMotion) {
    return null;
  }

  useEffect(() => {
    if (!cursorRef.current || !cursorDotRef.current) return;

    // Animate cursor ring to follow mouse
    gsap.to(cursorRef.current, {
      x: mousePos.x,
      y: mousePos.y,
      duration: 0.5,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    // Animate cursor dot (faster follow)
    gsap.to(cursorDotRef.current, {
      x: mousePos.x,
      y: mousePos.y,
      duration: 0.1,
      ease: 'power1.out',
      overwrite: 'auto',
    });

    // Add subtle trail effect
    if (trailRef.current && Math.random() > 0.7) {
      const dot = document.createElement('div');
      dot.className = 'pointer-events-none fixed w-1.5 h-1.5 bg-blue-500 rounded-full';
      dot.style.left = mousePos.x + 'px';
      dot.style.top = mousePos.y + 'px';
      dot.style.transform = 'translate(-50%, -50%)';
      dot.style.zIndex = '40';
      trailRef.current.appendChild(dot);

      gsap.to(dot, {
        opacity: 0,
        y: -20,
        duration: 0.6,
        ease: 'power2.out',
        onComplete: () => dot.remove(),
      });
    }
  }, [mousePos]);

  useEffect(() => {
    // Handle interactive elements
    const handleMouseEnter = () => setCursorState('hover');
    const handleMouseLeave = () => setCursorState('default');
    const handleMouseDown = () => setCursorState('click');
    const handleMouseUp = () => setCursorState('hover');

    const interactiveElements = document.querySelectorAll(
      'a, button, [role="button"], input, textarea, select, .interactive'
    );

    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
      el.addEventListener('mousedown', handleMouseDown);
      el.addEventListener('mouseup', handleMouseUp);
    });

    document.addEventListener('mouseup', () => setCursorState('default'));

    return () => {
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
        el.removeEventListener('mousedown', handleMouseDown);
        el.removeEventListener('mouseup', handleMouseUp);
      });
    };
  }, []);

  const sizeClasses: Record<CursorState, string> = {
    default: 'w-8 h-8 after:w-2 after:h-2',
    hover: 'w-12 h-12 after:w-3 after:h-3',
    click: 'w-6 h-6 after:w-1.5 after:h-1.5',
    drag: 'w-10 h-10 after:w-2.5 after:h-2.5',
  };

  const opacityClasses: Record<CursorState, string> = {
    default: 'opacity-100',
    hover: 'opacity-75',
    click: 'opacity-90',
    drag: 'opacity-75',
  };

  return (
    <>
      {/* Cursor Ring */}
      <div
        ref={cursorRef}
        className={cn(
          'pointer-events-none fixed top-0 left-0 z-50',
          'transition-all duration-200',
          sizeClasses[cursorState],
          opacityClasses[cursorState],
          'border border-blue-500 rounded-full',
          'transform -translate-x-1/2 -translate-y-1/2'
        )}
        aria-hidden="true"
      />

      {/* Cursor Dot */}
      <div
        ref={cursorDotRef}
        className={cn(
          'pointer-events-none fixed top-0 left-0 z-50',
          'w-1 h-1 bg-blue-500 rounded-full',
          'transform -translate-x-1/2 -translate-y-1/2',
          'mix-blend-mode-screen'
        )}
        aria-hidden="true"
      />

      {/* Trail Container */}
      <div ref={trailRef} className="pointer-events-none fixed inset-0 z-40" />
    </>
  );
};

export default CustomCursor;
