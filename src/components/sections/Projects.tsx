'use client';

/**
 * Projects Section
 * Horizontal scrolling gallery with project cards
 */
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TiltCard } from '@/components/ui/Card';
import { MagneticButton } from '@/components/ui/Button';
import { Project } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsProps {
  id?: string;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'HRMS – CECOS University',
    description: 'Human Resource Management System',
    longDescription:
      'Comprehensive Human Resource Management System built for university administration, handling employee records, attendance tracking, leave management, and payroll processing.',
    technologies: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Redis',
      'JWT',
      'Material-UI',
    ],
    highlights: [
      'Role-based access control',
      'Automated workflows',
      'Real-time notifications',
      'Dashboard analytics',
    ],
    status: 'Production',
    link: '#',
    github: '#',
  },
  {
    id: '2',
    title: 'Disaster Management Tool',
    description: 'Real-time emergency response platform',
    longDescription:
      'Real-time disaster response coordination platform with interactive mapping, resource tracking, and communication channels for emergency response teams.',
    technologies: [
      'React',
      'Leaflet.js',
      'Socket.io',
      'Node.js',
      'PostgreSQL',
      'Docker',
    ],
    highlights: [
      'Real-time updates',
      'Geospatial analysis',
      'Offline-first architecture',
      'Mobile responsive',
    ],
    status: 'Research Project',
    link: '#',
  },
  {
    id: '3',
    title: 'Pak Air – Sehat Awaz',
    description: 'Healthcare awareness platform',
    longDescription:
      'Healthcare awareness platform providing air quality information and health recommendations with multi-language support and accessibility features.',
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Strapi CMS',
      'Chart.js',
    ],
    highlights: [
      'Multi-language support',
      'Progressive Web App',
      'Accessibility-first',
      'Real-time data',
    ],
    status: 'Production',
    link: '#',
    github: '#',
  },
  {
    id: '4',
    title: 'Stallion Wear',
    description: 'E-commerce platform',
    longDescription:
      'Full-featured e-commerce platform for athletic wear with product catalog, cart management, payment processing, and order tracking.',
    technologies: [
      'React',
      'Node.js',
      'Stripe',
      'MongoDB',
      'AWS S3',
      'Cloudinary',
    ],
    highlights: [
      'Payment integration',
      'Inventory management',
      'Admin dashboard',
      'Order tracking',
    ],
    status: 'Production',
    link: '#',
    github: '#',
  },
];

export const Projects: React.FC<ProjectsProps> = ({ id = 'projects' }) => {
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
        end: () =>
          `+=${containerRef.current!.scrollWidth - window.innerWidth}`,
      },
      x: () =>
        -(containerRef.current!.scrollWidth - window.innerWidth),
      ease: 'none',
    });
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="py-24 lg:py-32 bg-surface border-t border-b border-border"
    >
      <div className="container-max mb-16">
        <SectionHeading
          accent="Portfolio"
          title="Featured Projects"
          subtitle="A selection of impactful projects across research, education, and commerce"
        />
      </div>

      {/* Horizontal Scroll Container */}
      <div className="overflow-hidden">
        <div
          ref={containerRef}
          className="flex gap-6 px-4 sm:px-6 lg:px-8"
          style={{ width: 'fit-content' }}
        >
          {projects.map((project) => (
            <TiltCard
              key={project.id}
              tiltAmount={15}
              className="flex-shrink-0 w-full sm:w-[32rem] p-8 space-y-4 flex flex-col"
            >
              {/* Header */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-xl text-text">
                    {project.title}
                  </h3>
                  <span className="text-xs px-2 py-1 rounded-md bg-blue-500/10 text-blue-500 border border-blue-500/20">
                    {project.status}
                  </span>
                </div>
                <p className="text-blue-500 text-sm font-medium">
                  {project.description}
                </p>
              </div>

              {/* Description */}
              <p className="text-text-muted text-sm leading-relaxed flex-1">
                {project.longDescription}
              </p>

              {/* Highlights */}
              <div>
                <h4 className="text-text text-sm font-semibold mb-2">
                  Highlights:
                </h4>
                <ul className="text-text-muted text-xs space-y-1">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-blue-500">▸</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs rounded-md bg-surface-light text-text-muted border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3 pt-4">
                {project.link && (
                  <MagneticButton
                    variant="secondary"
                    size="sm"
                    onClick={() => window.open(project.link, '_blank')}
                  >
                    Live Demo
                  </MagneticButton>
                )}
                {project.github && (
                  <MagneticButton
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(project.github, '_blank')}
                  >
                    GitHub
                  </MagneticButton>
                )}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
