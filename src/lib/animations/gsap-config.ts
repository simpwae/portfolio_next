/**
 * GSAP configuration and setup utilities
 */
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ReactNode } from 'react';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Initialize GSAP with default settings
 */
export function initializeGSAP(): void {
  // Set default easing and animation properties
  gsap.defaults({
    ease: 'power2.inOut',
    duration: 0.6,
  });
}

/**
 * Text reveal animation configuration
 */
export const textRevealConfig = {
  y: 100,
  opacity: 0,
  stagger: 0.05,
  duration: 0.8,
  ease: 'power3.out',
};

/**
 * Scroll trigger animation configuration
 */
export const scrollAnimationConfig = {
  y: 100,
  opacity: 0,
  scrollTrigger: {
    markers: false,
  },
};
