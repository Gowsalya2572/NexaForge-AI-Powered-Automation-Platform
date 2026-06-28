import React, { useCallback } from 'react';
import Icon from './Icon';

const MobileAccordion = React.memo(({ features, activeIndex, onChange }) => {
  const handleKeyDown = useCallback(
    (event, index) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onChange(index);
      }
    },
    [onChange],
  );

  return (
    <div className="grid gap-3 md:hidden">
      {features.map((feature, index) => {
        const open = activeIndex === index;
        return (
          <article key={feature.title} className="glass-card rounded-lg">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 p-4 text-left"
              aria-expanded={open}
              aria-controls={`mobile-feature-${index}`}
              onClick={() => onChange(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-forsythia/10">
                  <Icon name={feature.icon} className={`h-6 w-6 ${feature.icon === "cube-16-solid.svg"
                      ? "icon-black"
                      : "icon-yellow"
                    }`}
                  />
                </span>
                <span className="font-mono text-base font-bold text-arctic">{feature.title}</span>
              </span>
              <Icon name={open ? 'chevron-up' : 'chevron-down'} className="h-5 w-5" />
            </button>
            <div id={`mobile-feature-${index}`} className={`grid transition-[grid-template-rows] duration-[350ms] ease-in-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <div className="px-4 pb-5">
                  <p className="text-sm leading-6 text-mint/75">{feature.summary}</p>
                  <p className="mt-4 font-mono text-2xl font-bold text-forsythia">{feature.metric}</p>
                  <p className="text-xs uppercase tracking-[0.16em] text-mint/65">{feature.metricLabel}</p>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
});

MobileAccordion.displayName = 'MobileAccordion';

export default MobileAccordion;
