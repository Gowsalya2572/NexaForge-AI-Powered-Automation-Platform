import React from 'react';
import Container from './Container';
import SectionHeading from './SectionHeading';

const testimonials = [
  {
    quote: 'NexaForge compressed our month-end operational checks into a governed workflow that finance and data teams both trust.',
    name: 'Amara Lee',
    role: 'VP Data Operations, VantaCore',
  },
  {
    quote: 'The audit layer is the reason our security group approved autonomous agents in production. Every action has context.',
    name: 'Marcus Chen',
    role: 'CISO, Northstar Bank',
  },
  {
    quote: 'We replaced dozens of brittle scripts with agent orchestration that business users can actually reason about.',
    name: 'Priya Raman',
    role: 'COO, HelioGrid',
  },
];

const Testimonials = React.memo(() => (
  <section className="section-pad bg-nocturnal/35" aria-labelledby="testimonials-heading">
    <Container>
      <SectionHeading eyebrow="Social proof" title="Built for teams that need speed and evidence" />
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {testimonials.map((item) => (
          <article key={item.name} className="glass-card rounded-xl p-6">
            <div className="flex gap-1" aria-label="Five star rating">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index} className="font-mono text-lg text-forsythia">★</span>
              ))}
            </div>
            <blockquote className="mt-5 text-base leading-7 text-mint/82">“{item.quote}”</blockquote>
            <div className="mt-6 border-t border-arctic/10 pt-5">
              <p className="font-mono font-bold text-arctic">{item.name}</p>
              <p className="mt-1 text-sm text-mint/62">{item.role}</p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  </section>
));

Testimonials.displayName = 'Testimonials';

export default Testimonials;
