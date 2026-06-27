import React, { useCallback, useState } from "react";
import { features } from "../utils/constants";

import Container from "./Container";
import SectionHeading from "./SectionHeading";
import FeatureCard from "./FeatureCard";
import MobileAccordion from "./MobileAccordion";
import AIActivityCard from "./AIActivityCard";

const BentoFeatures = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleActivate = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="section-pad relative overflow-hidden bg-noir"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 rounded-full bg-forsythia/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-[#114C5A]/20 blur-3xl" />

      <Container>
        <SectionHeading
          eyebrow="AI Feature Stack"
          title="A Control Plane For Enterprise Automation"
        >
          Govern every workflow, AI agent, approval, exception, and data
          movement from one intelligent operating layer.
        </SectionHeading>

        {/* Desktop */}
        <div className="mt-12 hidden grid-cols-1 gap-4 md:grid md:auto-rows-[minmax(16rem,auto)] md:grid-cols-4">


          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={feature.layout}
            >
              <FeatureCard
                feature={feature}
                index={index}
                active={activeIndex === index}
                onActivate={handleActivate}
              />
            </div>
          ))}

          {/* 7th Card */}
          <div className="md:col-span-2">
            <AIActivityCard />
          </div>

        </div>

        {/* Mobile */}
        <div className="mt-12 md:hidden">
          <MobileAccordion
            features={features}
            activeIndex={activeIndex}
            onChange={handleActivate}
          />
        </div>

      </Container>
    </section>
  );
};

export default React.memo(BentoFeatures);
