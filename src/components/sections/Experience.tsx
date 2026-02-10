'use client';

/**
 * Experience Section
 * Timeline with horizontal scroll cards
 */
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TiltCard } from '@/components/ui/Card';
import { Experience } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceProps {
  id?: string;
}

const experiences: Experience[] = [
  {
    id: '1',
    title: 'Full Stack Developer & Researcher Intern',
    company: 'CDGAI, CECOS University',
    period: '2024 - Present',
    description:
      'Contributing to cutting-edge research projects by developing full-stack solutions for data analysis, visualization, and academic research tools.',
    responsibilities: [
      'Architected and developed HRMS system for university-wide employee management',
      'Built disaster management visualization tool processing real-time data',
      'Implemented research data pipelines and interactive dashboards',
      'Collaborated with researchers on technical requirements',
    ],
    impact: [
      'Streamlined HR processes for 200+ faculty members',
      'Enabled real-time disaster response coordination',
      'Reduced manual data processing time by 70%',
    ],
    technologies: [
      'MongoDB',
      'Express.js',
      'React',
      'Node.js',
      'TypeScript',
      'Chart.js',
    ],
  },
  {
    id: '2',
    title: 'Web Development Instructor',
    company: 'Saylani Mass IT Training Program',
    period: '2023 - 2024',
    description:
      'Empowered aspiring developers through comprehensive web development curriculum. Designed course content and mentored students from fundamentals to full-stack deployment.',
    responsibilities: [
      'Taught HTML, CSS, JavaScript, React, and Node.js to 100+ students',
      'Designed project-based curriculum with real-world applications',
      'Conducted code reviews and one-on-one mentorship sessions',
      'Guided students through portfolio projects and job preparation',
    ],
    impact: [
      '60+ students successfully transitioned to development roles',
      'Created open-source learning resources used by wider community',
      'Established project-based learning methodology',
    ],
    technologies: ['React', 'Node.js', 'Git', 'MongoDB', 'RESTful APIs'],
  },
  {
    id: '3',
    title: 'Freelance Frontend Developer',
    company: 'Self-Employed',
    period: '2022 - Present',
    description:
      'Delivered production-ready web applications for diverse clients including healthcare, e-commerce, and logistics sectors.',
    responsibilities: [
      'Client requirement analysis and technical consulting',
      'UI/UX implementation from Figma designs',
      'Frontend architecture and state management',
      'API integration and performance optimization',
      'Deployment and maintenance',
    ],
    impact: [
      'Delivered 10+ projects with 100% client satisfaction',
      'Achieved <2s load times across all deployments',
      'Built reusable component libraries',
    ],
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Firebase',
      'Stripe',
    ],
  },
];

export const EnumerableExperience: React.FC<ExperienceProps> = ({
  id = 'experience',
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Horizontal scroll animation
    gsap.to(containerRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 1,
        end: () => `+=${containerRef.current!.scrollWidth - window.innerWidth}`,
      },
      x: () =>
        -(containerRef.current!.scrollWidth - window.innerWidth),
      ease: 'none',
    });
  }, []);

  return (
    <section id={id} ref={sectionRef} className="py-24 lg:py-32">
      <div className="container-max mb-16">
        <SectionHeading
          accent="My Journey"
          title="Professional Experience"
          subtitle="Real-world impact across research, education, and production development"
        />
      </div>

      {/* Horizontal Scroll Container */}
      <div className="overflow-hidden">
        <div
          ref={containerRef}
          className="flex gap-6 px-4 sm:px-6 lg:px-8"
          style={{ width: 'fit-content' }}
        >
          {experiences.map((exp, idx) => (
            <TiltCard
              key={exp.id}
              tiltAmount={10}
              className="flex-shrink-0 w-full sm:w-96 p-8 space-y-4"
            >
              {/* Timeline dot */}
              {idx === 0 && (
                <div className="w-3 h-3 rounded-full bg-blue-500" />
              )}

              <div>
                <h3 className="font-semibold text-lg text-text">
                  {exp.title}
                </h3>
                <p className="text-blue-500 text-sm font-medium">{exp.company}</p>
                <p className="text-text-muted text-sm">{exp.period}</p>
              </div>

              <p className="text-text-muted text-sm leading-relaxed">
                {exp.description}
              </p>

              {/* Responsibilities */}
              <div>
                <h4 className="text-text text-sm font-semibold mb-2">
                  Responsibilities:
                </h4>
                <ul className="text-text-muted text-xs space-y-1">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-blue-500">▸</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 pt-4">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs rounded-md bg-gray-900 text-blue-500 border border-blue-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnumerableExperience;
