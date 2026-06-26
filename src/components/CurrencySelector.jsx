import React from 'react';

const currencies = ['USD', 'EUR', 'INR'];

const CurrencySelector = React.memo(({ currency, onChange }) => (
  <label className="flex items-center gap-3 text-sm font-medium text-mint/75">
    Currency
    <select
      value={currency}
      onChange={(event) => onChange(event.target.value)}
      className="rounded-md border border-arctic/10 bg-noir px-3 py-2 font-mono text-sm text-arctic"
      aria-label="Select billing currency"
    >
      {currencies.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  </label>
));

CurrencySelector.displayName = 'CurrencySelector';

export default CurrencySelector;
