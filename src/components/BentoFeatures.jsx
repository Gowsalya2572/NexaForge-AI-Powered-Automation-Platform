import React, { useCallback, useState } from 'react';
import { features } from '../utils/constants';
import Container from './Container';
import FeatureCard from './FeatureCard';
import MobileAccordion from './MobileAccordion';
import SectionHeading from './SectionHeading';

const BentoFeatures = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const handleActivate = useCallback((index) => setActiveIndex(index), []);

  return (
    <section id="features" className="section-pad bg-noir" aria-labelledby="features-heading">
      <Container>
        <SectionHeading eyebrow="AI feature stack" title="A control plane for enterprise automation">
          Govern every agent, data movement, exception, and approval from one high-signal operating layer.
        </SectionHeading>

        <div className="mt-12 hidden grid-cols-1 gap-4 md:grid md:auto-rows-[minmax(16rem,auto)] md:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} active={activeIndex === index} onActivate={handleActivate} />
          ))}
        </div>

        <div className="mt-10">
          <MobileAccordion features={features} activeIndex={activeIndex} onChange={handleActivate} />
        </div>
      </Container>
    </section>
  );
};

export default BentoFeatures;
