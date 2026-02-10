'use client';

/**
 * About Section
 * Professional narrative with perspective tilt card
 */
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TiltCard } from '@/components/ui/Card';
import { MagneticButton } from '@/components/ui/Button';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  id?: string;
}

const strengths = [
  'Research-driven development methodology',
  'Full-stack MERN architecture',
  'Scalable system design',
  'User-centric problem solving',
];

export const About: React.FC<AboutProps> = ({ id = 'about' }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Animate content on scroll
    gsap.from(contentRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
        once: true,
      },
      y: 100,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="section bg-surface border-t border-b border-border"
    >
      <div className="container-max">
        <SectionHeading
          accent="About Me"
          title="Full-Stack Developer with a Research Mindset"
          subtitle="Building scalable systems at the intersection of research, education, and production."
        />

        <div
          ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left: Content */}
          <div className="space-y-6">
            <p className="text-lg text-text-muted leading-relaxed">
              I build scalable full-stack applications that sit at the intersection
              of research, education, and production. My work ranges from academic
              tools for universities to commercial platforms used by real customers.
            </p>

            <p className="text-lg text-text-muted leading-relaxed">
              At CDGAI, I design and implement data-driven solutions and research
              tools. As an instructor at Saylani Mass IT, I help new developers ship
              their first real projects. As a freelancer, I deliver production-ready
              web apps for clients across industries.
            </p>

            <p className="text-lg text-text-muted leading-relaxed">
              I approach development with a researcher&apos;s curiosity and an
              engineer&apos;s pragmatism—writing clean, maintainable code that solves
              real problems.
            </p>

            {/* Key Strengths */}
            <div className="pt-6 space-y-3">
              <h3 className="font-semibold text-text">Key Strengths</h3>
              <ul className="space-y-2">
                {strengths.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-text-muted text-sm"
                  >
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="pt-6 flex flex-wrap gap-4">
              <MagneticButton
                variant="primary"
                size="lg"
                onClick={() =>
                  document
                    .getElementById('projects')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                View Projects
              </MagneticButton>
              <MagneticButton
                variant="outline"
                size="lg"
                onClick={() =>
                  document
                    .getElementById('contact')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Get in Touch
              </MagneticButton>
            </div>
          </div>

          {/* Right: Code-themed profile card with Tilt Effect */}
          <TiltCard tiltAmount={15} className="p-0 flex items-center justify-center">
            <div className="w-full max-w-md rounded-xl bg-surface-light border border-border/70 shadow-lg overflow-hidden">
              {/* Editor-style header */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-[#101010]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                </div>
                <span className="text-[11px] font-mono text-text-muted">
                  profile.ts
                </span>
              </div>

              {/* Code content */}
              <div className="px-5 py-4 font-mono text-sm text-text-muted space-y-1">
                <p className="text-xs text-text-muted/70 mb-1">// Naqash Amjad</p>
                <p>
                  <span className="text-blue-400">const</span>{' '}
                  <span className="text-emerald-300">role</span>{' '}
                  <span className="text-blue-400">=</span>{' '}
                  <span className="text-amber-300">
                    &quot;Full-Stack Developer&quot;
                  </span>
                  <span className="text-blue-400">;</span>
                </p>
                <p>
                  <span className="text-blue-400">const</span>{' '}
                  <span className="text-emerald-300">focus</span>{' '}
                  <span className="text-blue-400">=</span>{' '}
                  <span className="text-amber-300">
                    &quot;Research · Education · Production&quot;
                  </span>
                  <span className="text-blue-400">;</span>
                </p>
                <p>
                  <span className="text-blue-400">const</span>{' '}
                  <span className="text-emerald-300">stack</span>{' '}
                  <span className="text-blue-400">=</span>{' '}
                  <span className="text-sky-300">
                    [&quot;MongoDB&quot;, &quot;Express&quot;, &quot;React&quot;,
                    &quot;Node.js&quot;]
                  </span>
                  <span className="text-blue-400">;</span>
                </p>
                <p>
                  <span className="text-blue-400">const</span>{' '}
                  <span className="text-emerald-300">currentFocus</span>{' '}
                  <span className="text-blue-400">=</span>{' '}
                  <span className="text-amber-300">
                    &quot;Scalable systems &amp; data-driven tools&quot;
                  </span>
                  <span className="text-blue-400">;</span>
                  <span
                    className="code-caret ml-1"
                    aria-hidden="true"
                  >
                    ▎
                  </span>
                </p>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
};

export default About;
