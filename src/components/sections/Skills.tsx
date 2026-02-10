'use client';

/**
 * Skills Section
 * Bento grid layout with skill categories
 */
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TiltCard } from '@/components/ui/Card';
import { Skill } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface SkillsProps {
  id?: string;
}

const skillCategories: Skill[] = [
  {
    category: 'Frontend Development',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Material-UI',
      'Framer Motion',
      'GSAP',
      'Redux',
      'Zustand',
      'React Query',
    ],
  },
  {
    category: 'Backend Development',
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'GraphQL',
      'Socket.io',
      'JWT',
      'OAuth',
      'Microservices',
    ],
  },
  {
    category: 'Databases & Storage',
    items: [
      'MongoDB',
      'PostgreSQL',
      'Redis',
      'Firebase',
      'Supabase',
      'AWS S3',
    ],
  },
  {
    category: 'Tools & Platforms',
    items: [
      'Git & GitHub',
      'Docker',
      'AWS',
      'Vercel',
      'Linux',
      'Postman',
      'Figma',
      'VS Code',
      'Jira',
    ],
  },
  {
    category: 'Additional Skills',
    items: [
      'IoT Development',
      'Data Visualization',
      'System Architecture',
      'Technical Documentation',
      'Code Review',
      'Performance Optimization',
    ],
  },
];

export const Skills: React.FC<SkillsProps> = ({ id = 'skills' }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    // Stagger animation for skill cards
    const cards = gridRef.current.querySelectorAll('[data-skill-card]');
    gsap.from(cards, {
      scrollTrigger: {
        trigger: gridRef.current,
        start: 'top 60%',
        once: true,
      },
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power3.out',
    });

    // Subtle float animation for section label
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: 10, opacity: 0 },
        {
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 70%',
            once: true,
          },
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
        }
      );
    }
  }, []);

  return (
    <section id={id} ref={sectionRef} className="section">
      <div className="container-max">
        <div ref={titleRef}>
          <SectionHeading
            accent="Expertise"
            title="Technical Skills"
            subtitle="A comprehensive toolkit built through real-world development experience"
          />
        </div>

        {/* Bento Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max"
        >
          {skillCategories.map((skillGroup, idx) => (
            <TiltCard
              key={skillGroup.category}
              tiltAmount={10}
              data-skill-card
              className={`p-6 space-y-4 ${
                idx === 0 || idx === 2 ? 'lg:col-span-1' : 'lg:col-span-1'
              }`}
            >
              <h3 className="font-semibold text-lg text-text">
                {skillGroup.category}
              </h3>

              {/* Skill Items as Tags */}
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20 hover:border-blue-500/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Skill Assessment Bar */}
              <div className="pt-4 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-text-muted">Proficiency</span>
                  <span className="text-blue-500 font-semibold">Expert</span>
                </div>
                <div className="w-full h-1 bg-surface-light rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all duration-1000"
                    style={{ width: '90%' }}
                  />
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
