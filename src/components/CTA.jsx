import React from 'react';
import Container from './Container';
import Icon from './Icon';

const CTA = React.memo(() => (
  <section id="cta" className="bg-nocturnal/35 py-16 sm:py-20" aria-labelledby="cta-heading">
    <Container>
      <div className="gradient-border rounded-xl p-6 sm:p-10 lg:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow">Deploy the next workflow</p>
            <h2 id="cta-heading" className="mt-4 max-w-3xl font-mono text-3xl font-bold text-arctic sm:text-5xl">
              Put autonomous data operations into production this quarter.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-mint/76">
              Ship a secure AI automation layer with governance, pricing clarity, and operational visibility from day one.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href="mailto:sales@nexaforge.ai" className="btn btn-primary">Book enterprise demo <Icon name="chevron-right" className="h-4 w-4 invert" /></a>
            <a href="#features" className="btn btn-secondary">Review features</a>
          </div>
        </div>
      </div>
    </Container>
  </section>
));

CTA.displayName = 'CTA';

export default CTA;
