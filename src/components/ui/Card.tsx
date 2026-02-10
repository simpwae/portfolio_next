'use client';

/**
 * Tilt Card Component
 * Card with 3D perspective tilt effect on mouse move
 */
import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { cn } from '@/lib/utils/cn';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  tiltAmount?: number;
  disabled?: boolean;
}

export const TiltCard = React.forwardRef<HTMLDivElement, TiltCardProps>(
  ({ children, tiltAmount = 20, disabled = false, className, ...props }, ref) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const finalRef = ref || cardRef;
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
      if (disabled || typeof finalRef === 'function') return;

      const card = finalRef.current;
      if (!card) return;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        gsap.to(card, {
          rotateY: x * tiltAmount,
          rotateX: -y * tiltAmount,
          duration: 0.5,
          ease: 'power2.out',
        });

        // Light effect (optional)
        const lightX = x * 100;
        const lightY = y * 100;
        gsap.to(card, {
          '--light-x': `${lightX}%`,
          '--light-y': `${lightY}%`,
          duration: 0.5,
        } as any);
      };

      const handleMouseLeave = () => {
        setIsHovering(false);
        gsap.to(card, {
          rotateY: 0,
          rotateX: 0,
          duration: 0.5,
          ease: 'power2.out',
        });
      };

      const handleMouseEnter = () => {
        setIsHovering(true);
      };

      card.addEventListener('mousemove', handleMouseMove);
      card.addEventListener('mouseleave', handleMouseLeave);
      card.addEventListener('mouseenter', handleMouseEnter);

      return () => {
        card.removeEventListener('mousemove', handleMouseMove);
        card.removeEventListener('mouseleave', handleMouseLeave);
        card.removeEventListener('mouseenter', handleMouseEnter);
      };
    }, [tiltAmount, disabled, finalRef]);

    return (
      <div
        ref={finalRef}
        className={cn(
          'rounded-xl glass glass-hover will-transform perspective p-6',
          'transition-all duration-300 smooth-transition',
          'hover:shadow-glass-lg hover:border-blue-500 hover:glow-accent-lg',
          !disabled && 'cursor-pointer',
          className
        )}
        style={{
          transformStyle: 'preserve-3d',
          perspective: '1000px',
        } as React.CSSProperties}
        {...props}
      >
        <div
          style={{
            transformStyle: 'preserve-3d',
          } as React.CSSProperties}
        >
          {children}
        </div>
      </div>
    );
  }
);

TiltCard.displayName = 'TiltCard';

export default TiltCard;
