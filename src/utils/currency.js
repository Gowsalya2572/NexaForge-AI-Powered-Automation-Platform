export const currencySymbols = {
  INR: '₹',
  USD: '$',
  EUR: '€',
};

export const formatCurrency = (value, currency) =>
  new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
    maximumFractionDigits: 0,
  }).format(value);
