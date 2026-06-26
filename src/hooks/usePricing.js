import { useCallback, useMemo, useState } from 'react';
import { annualDiscount, currencyMultiplier, pricingMatrix } from '../utils/pricingMatrix';

export const usePricing = () => {
  const [currency, setCurrency] = useState('USD');
  const [billing, setBilling] = useState('monthly');

  const prices = useMemo(() => {
    const basePrices = pricingMatrix[billing][currency];
    const discount = billing === 'annual' ? 1 - annualDiscount : 1;
    const multiplier = currencyMultiplier[currency];
    return basePrices.map((price) => Math.round(price * multiplier * discount));
  }, [billing, currency]);

  const updateCurrency = useCallback((nextCurrency) => setCurrency(nextCurrency), []);
  const updateBilling = useCallback((nextBilling) => setBilling(nextBilling), []);

  return { billing, currency, prices, updateBilling, updateCurrency };
};
