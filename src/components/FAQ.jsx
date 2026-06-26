import React, { useCallback, useState } from 'react';
import Container from './Container';
import Icon from './Icon';
import SectionHeading from './SectionHeading';

const faqs = [
  ['How quickly can teams launch?', 'Most teams connect core sources and deploy their first governed workflow in under one day.'],
  ['Does NexaForge support regulated environments?', 'Yes. Permissioned agents, audit search, SAML, and residency controls are designed for enterprise review.'],
  ['Can pricing change by region?', 'Yes. The pricing engine applies currency-specific regional multipliers and annual discounts programmatically.'],
  ['Do we need engineering for every workflow?', 'No. Engineering can define guardrails while operators compose approved automations from reusable blocks.'],
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const toggle = useCallback((index) => setOpenIndex((current) => (current === index ? -1 : index)), []);

  return (
    <section id="faq" className="section-pad bg-noir" aria-labelledby="faq-heading">
      <Container>
        <SectionHeading eyebrow="FAQ" title="Answers for security, data, and operations leaders" />
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqs.map(([question, answer], index) => {
            const open = openIndex === index;
            return (
              <article key={question} className="glass-card rounded-lg">
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={open}
                  aria-controls={`faq-${index}`}
                >
                  <span className="font-mono text-base font-bold text-arctic">{question}</span>
                  <Icon name={open ? 'chevron-up' : 'chevron-down'} className="h-5 w-5" />
                </button>
                <div id={`faq-${index}`} className={`grid transition-[grid-template-rows] duration-[350ms] ease-in-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-6 text-mint/75">{answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
