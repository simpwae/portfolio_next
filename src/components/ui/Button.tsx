'use client';

/**
 * Magnetic Button Component
 * Button with hover magnetic effect
 */
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { cn } from '@/lib/utils/cn';

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  isLoading?: boolean;
  icon?: React.ReactNode;
  magnetic?: boolean;
}

export const MagneticButton = React.forwardRef<
  HTMLButtonElement,
  MagneticButtonProps
>(
  (
    {
      variant = 'primary',
      size = 'md',
      children,
      isLoading = false,
      icon,
      magnetic = true,
      className,
      onMouseMove,
      onMouseLeave,
      ...props
    },
    ref
  ) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const magneticRef = useRef<HTMLDivElement>(null);
    const finalRef = ref || buttonRef;

    // Magnetic effect
    useEffect(() => {
      if (!magnetic || typeof finalRef === 'function') return;

      const button = finalRef.current;
      if (!button) return;

      const handleMouseMove = (e: MouseEvent) => {
        if (!magneticRef.current) return;

        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const distance = Math.sqrt(x * x + y * y);

        if (distance < 100) {
          gsap.to(magneticRef.current, {
            x: x * 0.4,
            y: y * 0.4,
            duration: 0.4,
            ease: 'power2.out',
          });
        } else {
          gsap.to(magneticRef.current, {
            x: 0,
            y: 0,
            duration: 0.4,
            ease: 'power2.out',
          });
        }
      };

      const handleMouseLeave = () => {
        gsap.to(magneticRef.current, {
          x: 0,
          y: 0,
          duration: 0.4,
          ease: 'power2.out',
        });
      };

      button.addEventListener('mousemove', handleMouseMove);
      button.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        button.removeEventListener('mousemove', handleMouseMove);
        button.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, [magnetic, finalRef]);

    const variantClasses = {
      primary: 'bg-blue-500 hover:bg-blue-400 text-white shadow-glow hover:shadow-glow-lg will-transform glow-accent',
      secondary: 'glass glass-hover text-text hover:text-white',
      outline: 'border border-blue-500 text-blue-500 hover:bg-glass-accent hover:border-blue-400 hover:text-blue-400 will-transform',
    };

    const sizeClasses = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };

    return (
      <button
        ref={finalRef}
        className={cn(
          'relative inline-flex items-center justify-center rounded-lg font-medium',
          'transition-all duration-300 focus-ring disabled:opacity-50 disabled:cursor-not-allowed',
          'hover:scale-105 active:scale-95 smooth-transition',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        disabled={isLoading || props.disabled}
        {...props}
      >
        <div
          ref={magneticRef}
          className="flex items-center justify-center gap-2"
        >
          {isLoading && (
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          )}
          {icon && !isLoading && icon}
          <span>{children}</span>
        </div>
      </button>
    );
  }
);

MagneticButton.displayName = 'MagneticButton';

export default MagneticButton;
