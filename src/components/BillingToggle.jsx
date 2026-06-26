import React from 'react';

const BillingToggle = React.memo(({ billing, onChange }) => (
  <div className="inline-flex rounded-md border border-arctic/10 bg-arctic/[0.045] p-1" role="group" aria-label="Select billing interval">
    {['monthly', 'annual'].map((item) => {
      const active = billing === item;
      return (
        <button
          key={item}
          type="button"
          onClick={() => onChange(item)}
          className={`rounded px-4 py-2 text-sm font-semibold capitalize transition duration-200 ${
            active ? 'bg-forsythia text-noir' : 'text-mint/72 hover:text-arctic'
          }`}
          aria-pressed={active}
        >
          {item}
        </button>
      );
    })}
  </div>
));

BillingToggle.displayName = 'BillingToggle';

export default BillingToggle;
