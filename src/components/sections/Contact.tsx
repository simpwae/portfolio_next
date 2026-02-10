'use client';

/**
 * Contact Section
 * Call-to-action with contact information and magnetic elements
 */
import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { MagneticButton } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

interface ContactProps {
  id?: string;
}

interface FormData {
  name: string;
  email: string;
  message: string;
}

export const Contact: React.FC<ContactProps> = ({ id = 'contact' }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!contentRef.current) return;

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

    if (headingRef.current) {
      gsap.from(headingRef.current, {
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 70%',
          once: true,
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Implement form submission to your email service
      // For now, just simulate the submission
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSubmitStatus('Message sent successfully! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', message: '' });

      // Clear status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus('Failed to send message. Please try again.');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className="section bg-surface border-t border-border"
    >
      <div className="container-max">
        <div ref={headingRef}>
          <SectionHeading
            align="center"
            title="Let's Build Something Great"
            subtitle="Currently available for full-time opportunities and select freelance projects. Interested in roles that challenge me to grow while contributing to meaningful products."
          />
        </div>

        <div
          ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto"
        >
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-text text-lg mb-2">
                Get In Touch
              </h3>
              <p className="text-text-muted">
                Feel free to reach out for collaborations or just a friendly hello!
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              <div>
                <p className="text-text-muted text-sm mb-1">Email</p>
                <a
                  href="mailto:naqashamjad@example.com"
                  className="text-blue-500 font-medium hover:text-blue-400 transition-colors text-lg"
                >
                  naqashamjad@example.com
                </a>
              </div>

              <div>
                <p className="text-text-muted text-sm mb-3">Social</p>
                <div className="flex flex-wrap gap-3">
                  <MagneticButton
                    variant="secondary"
                    size="md"
                    onClick={() => window.open('#', '_blank')}
                  >
                    LinkedIn
                  </MagneticButton>
                  <MagneticButton
                    variant="secondary"
                    size="md"
                    onClick={() => window.open('#', '_blank')}
                  >
                    GitHub
                  </MagneticButton>
                  <MagneticButton
                    variant="secondary"
                    size="md"
                    onClick={() => window.open('#', '_blank')}
                  >
                    Twitter
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full px-4 py-3 rounded-lg bg-surface-light border border-border text-text placeholder-text-muted focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="w-full px-4 py-3 rounded-lg bg-surface-light border border-border text-text placeholder-text-muted focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message..."
                rows={5}
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              />
            </div>

            {submitStatus && (
              <div
                className={`p-3 rounded-lg text-sm ${
                  submitStatus.includes('successfully')
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                    : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}
              >
                {submitStatus}
              </div>
            )}

            <MagneticButton
              variant="primary"
              size="lg"
              type="submit"
              disabled={isSubmitting}
              isLoading={isSubmitting}
              className="w-full"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </MagneticButton>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
