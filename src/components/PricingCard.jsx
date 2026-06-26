import React from 'react';
import { currencySymbols, formatCurrency } from '../utils/currency';

const PricingCard = React.memo(({ plan, price, currency, billing }) => (
  <article className={`flex h-full flex-col rounded-xl p-6 ${plan.highlighted ? 'gradient-border shadow-glow' : 'glass-card'}`}>
    {plan.highlighted ? (
      <p className="mb-4 w-fit rounded-full bg-forsythia px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-noir">Most popular</p>
    ) : null}
    <h3 className="font-mono text-2xl font-bold text-arctic">{plan.name}</h3>
    <p className="mt-3 min-h-12 text-sm leading-6 text-mint/72">{plan.description}</p>
    <p className="mt-7 font-mono text-5xl font-extrabold text-arctic">
      <span className="text-3xl text-forsythia">{currencySymbols[currency]}</span>
      {formatCurrency(price, currency)}
      <span className="font-sans text-sm font-medium text-mint/65"> /mo</span>
    </p>
    <p className="mt-2 text-xs uppercase tracking-[0.16em] text-mint/58">{billing === 'annual' ? 'Billed annually with 20% discount' : 'Billed monthly'}</p>
    <ul className="mt-8 grid gap-3 text-sm text-mint/78">
      {plan.features.map((feature) => (
        <li key={feature} className="flex gap-3">
          <span aria-hidden="true" className="mt-1 h-2 w-2 rounded-full bg-forsythia" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <a href="#cta" className={`btn mt-8 ${plan.highlighted ? 'btn-primary' : 'btn-secondary'}`} aria-label={`${plan.cta} with ${plan.name}`}>
      {plan.cta}
    </a>
  </article>
));

PricingCard.displayName = 'PricingCard';

export default PricingCard;
