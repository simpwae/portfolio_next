'use client';

/**
 * Footer Component
 * Code-inspired layout with clear navigation and socials
 */
import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-border mt-20 py-12">
      <div className="container-max">
        <div className="grid grid-cols-1 md:grid-cols-[2fr,1fr,1fr] gap-10 mb-10">
          {/* Brand / Summary */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full glass-sm px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>portfolio.footer</span>
            </div>
            <div className="text-2xl font-bold font-display text-blue-500">
              Naqash Amjad
            </div>
            <p className="text-text-muted text-sm">
              Full Stack Developer · System Architect · Problem Solver. Designing and
              building scalable products with a research-driven mindset.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-text mb-4 text-sm uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li>
                <a href="#about" className="hover:text-blue-500 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  className="hover:text-blue-500 transition-colors"
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="hover:text-blue-500 transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-blue-500 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold text-text mb-4 text-sm uppercase tracking-widest">
              Connect
            </h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/60 pt-6 mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-muted font-mono">
          <p>© {currentYear} naqash.dev · All rights reserved.</p>
          <p>
            <span className="text-blue-400">stack:</span> Next.js · React · Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
