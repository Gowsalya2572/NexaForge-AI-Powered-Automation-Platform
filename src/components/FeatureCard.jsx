import React from 'react';
import Icon from './Icon';
import PipelinePreview from "./PipelinePreview";
import AuditAnalytics from './AuditAnalytics';




const FeatureCard = React.memo(
  ({ feature, index, active, onActivate }) => {
    return (
      <article
        tabIndex={0}
        onMouseEnter={() => onActivate(index)}
        onFocus={() => onActivate(index)}
        className={`
    gradient-border
    group
    h-full
    rounded-2xl
    border
    border-white/5
    bg-noir/70
    backdrop-blur-xl
    p-6
    transition-all
    duration-200
    ease-out
    hover:-translate-y-1
    hover:shadow-glow
    ${active ? "ring-1 ring-forsythia/40 bg-arctic/[0.06]" : ""}
  `}
      >
        {/* HEADER */}

        <div className="flex items-start justify-between">

          <div className="grid h-12 w-12 place-items-center rounded-xl border border-forsythia/20 bg-forsythia/10">

            <Icon
              name={feature.icon}
              className={`h-6 w-6 ${feature.icon === "cube-16-solid.svg"
                  ? "icon-black"
                  : "icon-yellow"
                }`}
            />

          </div>

          <span className="font-mono text-xs tracking-[0.25em] text-mint/40">
            0{index + 1}
          </span>

        </div>

        {/* TITLE */}

        <h3 className="mt-6 font-mono text-2xl font-bold text-arctic">
          {feature.title}
        </h3>

        {/* DESCRIPTION */}

        <p className="mt-3 text-sm leading-7 text-mint/75">
          {feature.summary}
        </p>

        {/* VISUAL AREA */}

        <div className="mt-6 flex-1">

          {index === 0 && <PipelinePreview />}

          {index === 5 && <AuditAnalytics />}

        </div>

        {/* METRIC */}

        <div className="mt-6 rounded-xl border border-arctic/10 bg-noir/60 p-5">

          <p className="text-xs uppercase tracking-[0.18em] text-mint/60">
            Performance
          </p>

          <div className="mt-2 flex items-end justify-between">

            <h4 className="font-mono text-4xl font-bold text-forsythia">
              {feature.metric}
            </h4>

            <span className="text-xs uppercase tracking-widest text-mint/60">
              {feature.metricLabel}
            </span>

          </div>

        </div>

      </article>
    );
  }
);

FeatureCard.displayName = "FeatureCard";

export default FeatureCard;