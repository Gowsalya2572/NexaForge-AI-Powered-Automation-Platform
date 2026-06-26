import React from 'react';
import Icon from './Icon';

const sizeClasses = ['md:col-span-2 md:row-span-2', 'md:col-span-1', 'md:col-span-1', 'md:col-span-1', 'md:col-span-1', 'md:col-span-2'];

const FeatureCard = React.memo(({ feature, index, active, onActivate }) => (
  <article
    onMouseEnter={() => onActivate(index)}
    onFocus={() => onActivate(index)}
    tabIndex={0}
    className={`gradient-border group flex min-h-64 transform-gpu flex-col justify-between rounded-xl p-5 transition duration-200 ease-out hover:-translate-y-1 hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-forsythia ${sizeClasses[index] || ''} ${
      active ? 'bg-arctic/[0.075]' : ''
    }`}
  >
    <div>
      <div className="flex items-start justify-between gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-lg border border-forsythia/20 bg-forsythia/10">
          <Icon name={feature.icon} className="h-6 w-6 " />
        </div>
        <span className="font-mono text-sm text-mint/58">0{index + 1}</span>
      </div>
      <h3 className="mt-6 font-mono text-xl font-bold text-arctic">{feature.title}</h3>
      <p className="mt-4 text-sm leading-6 text-mint/75">{feature.summary}</p>
    </div>
    <dl className="mt-8 rounded-lg border border-arctic/10 bg-noir/58 p-4">
      <dt className="font-mono text-3xl font-bold text-forsythia">{feature.metric}</dt>
      <dd className="mt-1 text-xs uppercase tracking-[0.16em] text-mint/65">{feature.metricLabel}</dd>
    </dl>
  </article>
));

FeatureCard.displayName = 'FeatureCard';

export default FeatureCard;
