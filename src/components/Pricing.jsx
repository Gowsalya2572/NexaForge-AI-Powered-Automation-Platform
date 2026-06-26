import React from 'react';
import { usePricing } from '../hooks/usePricing';
import { plans } from '../utils/pricingMatrix';
import BillingToggle from './BillingToggle';
import Container from './Container';
import CurrencySelector from './CurrencySelector';
import PricingCard from './PricingCard';
import SectionHeading from './SectionHeading';

const Pricing = () => {
  const { billing, currency, prices, updateBilling, updateCurrency } = usePricing();

  return (
    <section id="pricing" className="section-pad bg-noir" aria-labelledby="pricing-heading">
      <Container>
        <SectionHeading eyebrow="Pricing matrix" title="Start focused, scale without re-platforming">
          Prices are computed from regional multipliers and billing cadence, keeping currency localization isolated to this section.
        </SectionHeading>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-arctic/10 bg-arctic/[0.045] p-4 sm:flex-row">
          <BillingToggle billing={billing} onChange={updateBilling} />
          <CurrencySelector currency={currency} onChange={updateCurrency} />
        </div>

        <div className="mt-6 rounded-lg border border-forsythia/20 bg-forsythia/10 p-4 text-sm text-mint/78">
          Annual billing applies a 20% discount after the selected regional multiplier.
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} plan={plan} price={prices[index]} currency={currency} billing={billing} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Pricing;
